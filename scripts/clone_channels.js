require("dotenv").config();
const fs = require("fs");
const path = require("path");

const SOURCE_GUILD_ID = "1573272872737181696";
const TARGET_GUILD_ID = "1468974005238104066";
const TOKEN = process.env.DISCORD_TOKEN;
const headers = { Authorization: `Bot ${TOKEN}`, "Content-Type": "application/json" };

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function api(path, method = "GET", body = null) {
  const opts = { method, headers: { ...headers } };
  if (body) opts.body = JSON.stringify(body);
  const res = await fetch(`https://discord.com/api/v10${path}`, opts);
  if (!res.ok) {
    const text = await res.text();
    // If rate-limited, wait and retry
    if (res.status === 429) {
      const data = JSON.parse(text);
      const retryAfter = (data.retry_after || 1) * 1000 + 500;
      console.warn(`[429] Rate limited. Retrying after ${retryAfter}ms...`);
      await sleep(retryAfter);
      return api(path, method, body);
    }
    throw new Error(`${method} ${path} failed (${res.status}): ${text}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

async function wipeTargetChannels() {
  console.log("--> Fetching current target channels for clean wipe...");
  const tgtChannels = await api(`/guilds/${TARGET_GUILD_ID}/channels`);
  console.log(`Found ${tgtChannels.length} existing channels in target guild.`);

  // Delete non-category channels first, then categories
  const nonCats = tgtChannels.filter(c => c.type !== 4);
  const cats = tgtChannels.filter(c => c.type === 4);

  for (const ch of [...nonCats, ...cats]) {
    try {
      console.log(`Deleting target channel: ${ch.name} (${ch.id})...`);
      await api(`/channels/${ch.id}`, "DELETE");
      await sleep(350);
    } catch (err) {
      console.error(`Failed to delete channel ${ch.name}:`, err.message);
    }
  }
  console.log("Old target channels cleaned.");
}

async function cloneCategoriesAndChannels() {
  const roleMapPath = path.join(__dirname, "role_map.json");
  let roleMap = {};
  if (fs.existsSync(roleMapPath)) {
    roleMap = JSON.parse(fs.readFileSync(roleMapPath, "utf-8"));
  }

  console.log("--> Fetching source channels...");
  const srcChannels = await api(`/guilds/${SOURCE_GUILD_ID}/channels`);
  console.log(`Found ${srcChannels.length} channels in source guild.`);

  const catMap = {}; // srcCatId -> tgtCatId
  const channelMap = {}; // srcChannelId -> tgtChannelId

  // Helper to map permission overwrites
  function mapOverwrites(overwrites) {
    if (!overwrites || !Array.isArray(overwrites)) return [];
    const mapped = [];
    for (const ow of overwrites) {
      let targetId = null;
      if (ow.id === SOURCE_GUILD_ID) {
        targetId = TARGET_GUILD_ID;
      } else if (ow.type === 0) { // Role
        targetId = roleMap[ow.id];
      } else if (ow.type === 1) { // Member
        // Discord member IDs are global across servers
        targetId = ow.id;
      }

      if (targetId) {
        mapped.push({
          id: targetId,
          type: ow.type,
          allow: ow.allow,
          deny: ow.deny
        });
      }
    }
    return mapped;
  }

  // 1. Create Categories (type === 4)
  const categories = srcChannels
    .filter(c => c.type === 4)
    .sort((a, b) => a.position - b.position);

  console.log(`--> Creating ${categories.length} categories...`);
  for (const cat of categories) {
    try {
      console.log(`Creating category: ${cat.name}...`);
      const body = {
        name: cat.name,
        type: 4,
        position: cat.position,
        permission_overwrites: mapOverwrites(cat.permission_overwrites)
      };
      const created = await api(`/guilds/${TARGET_GUILD_ID}/channels`, "POST", body);
      catMap[cat.id] = created.id;
      channelMap[cat.id] = created.id;
      console.log(`   -> Created category ID: ${created.id}`);
      await sleep(400);
    } catch (err) {
      console.error(`Failed to create category ${cat.name}:`, err.message);
    }
  }

  // 2. Create Non-Category Channels (Text 0, Voice 2, Announcement 5, Forum 15, Stage 13)
  // Skip ticket instances if they are temporary user tickets like 0005-buy-*, but user said "everything", so let's copy channels unless they are active transient tickets. Wait! Let's check ticket channels:
  // Categories like BUY TICKETS might have 0005-buy-itsmevictus. Copying them or creating empty categories?
  // Let's copy all channels as in source, or if it's transient user tickets, copying them doesn't hurt.
  const channels = srcChannels
    .filter(c => c.type !== 4)
    .sort((a, b) => a.position - b.position);

  console.log(`--> Creating ${channels.length} channels...`);
  for (const ch of channels) {
    try {
      console.log(`Creating channel: ${ch.name} (type: ${ch.type})...`);
      const body = {
        name: ch.name,
        type: ch.type,
        position: ch.position,
        topic: ch.topic || undefined,
        nsfw: ch.nsfw || undefined,
        rate_limit_per_user: ch.rate_limit_per_user || undefined,
        parent_id: ch.parent_id ? catMap[ch.parent_id] : undefined,
        permission_overwrites: mapOverwrites(ch.permission_overwrites)
      };

      if (ch.type === 2) { // Voice
        body.bitrate = ch.bitrate;
        body.user_limit = ch.user_limit;
      }

      const created = await api(`/guilds/${TARGET_GUILD_ID}/channels`, "POST", body);
      channelMap[ch.id] = created.id;
      console.log(`   -> Created channel ID: ${created.id}`);
      await sleep(400);
    } catch (err) {
      console.error(`Failed to create channel ${ch.name}:`, err.message);
    }
  }

  const chMapPath = path.join(__dirname, "channel_map.json");
  fs.writeFileSync(chMapPath, JSON.stringify(channelMap, null, 2));
  console.log(`Channel mapping saved to ${chMapPath} (${Object.keys(channelMap).length} mapped channels).`);
}

async function run() {
  await wipeTargetChannels();
  await cloneCategoriesAndChannels();
}

run().catch(console.error);
