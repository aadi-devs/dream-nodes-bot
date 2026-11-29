require("dotenv").config();
const fs = require("fs");
const path = require("path");

const SOURCE_GUILD_ID = "1573272872737181696";
const TARGET_GUILD_ID = "1468974005238104066";
const TOKEN = process.env.DISCORD_TOKEN;
const headers = { Authorization: `Bot ${TOKEN}`, "Content-Type": "application/json" };

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function api(apiPath, method = "GET", body = null) {
  const opts = { method, headers: { ...headers } };
  if (body) opts.body = JSON.stringify(body);
  const res = await fetch(`https://discord.com/api/v10${apiPath}`, opts);
  if (!res.ok) {
    const text = await res.text();
    if (res.status === 429) {
      let retryAfter = 2000;
      try {
        const data = JSON.parse(text);
        retryAfter = (data.retry_after || 2) * 1000 + 500;
      } catch (e) {}
      console.warn(`[429] Rate limited on ${apiPath}. Retrying in ${retryAfter}ms...`);
      await sleep(retryAfter);
      return api(apiPath, method, body);
    }
    throw new Error(`${method} ${apiPath} failed (${res.status}): ${text}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

function remapString(str, chMap, rMap) {
  if (typeof str !== "string") return str;
  let out = str;
  // Replace guild ID
  out = out.replace(new RegExp(SOURCE_GUILD_ID, "g"), TARGET_GUILD_ID);
  // Replace channel mentions <#123...>
  out = out.replace(/<#(\d+)>/g, (m, id) => {
    return chMap[id] ? `<#${chMap[id]}>` : m;
  });
  // Replace role mentions <@&123...>
  out = out.replace(/<@&(\d+)>/g, (m, id) => {
    return rMap[id] ? `<@&${rMap[id]}>` : m;
  });
  return out;
}

function deepRemap(obj, chMap, rMap) {
  if (!obj) return obj;
  if (typeof obj === "string") return remapString(obj, chMap, rMap);
  if (Array.isArray(obj)) return obj.map(item => deepRemap(item, chMap, rMap));
  if (typeof obj === "object") {
    const res = {};
    for (const [k, v] of Object.entries(obj)) {
      res[k] = deepRemap(v, chMap, rMap);
    }
    return res;
  }
  return obj;
}

async function run() {
  const chMapPath = path.join(__dirname, "channel_map.json");
  const rMapPath = path.join(__dirname, "role_map.json");
  const channelMap = JSON.parse(fs.readFileSync(chMapPath, "utf-8"));
  const roleMap = JSON.parse(fs.readFileSync(rMapPath, "utf-8"));

  // Sort channels by position or category order
  const srcChannels = await api(`/guilds/${SOURCE_GUILD_ID}/channels`);
  const textChannels = srcChannels
    .filter(c => c.type === 0 || c.type === 5)
    .sort((a, b) => a.position - b.position);

  console.log(`Starting content replication for ${textChannels.length} text/announcement channels...`);

  for (const ch of textChannels) {
    const srcId = ch.id;
    const tgtId = channelMap[srcId];
    if (!tgtId) {
      console.log(`Skipping unmapped channel: #${ch.name}`);
      continue;
    }

    // Skip personal active ticket channels like 0005-buy-*, 0006-queries-*
    if (/^\d{4}-/.test(ch.name) || ch.name.includes("-bought-")) {
      console.log(`Skipping individual client ticket channel: #${ch.name}`);
      continue;
    }

    // Skip welcome channel spam (individual member join alerts)
    if (ch.name.includes("ᴡᴇʟᴄᴏᴍᴇ") || ch.name.includes("welcome")) {
      console.log(`Skipping join-spam in welcome channel: #${ch.name}`);
      continue;
    }

    console.log(`\n========================================`);
    console.log(`--> Processing #${ch.name} (${srcId} -> ${tgtId})...`);

    let messages = [];
    try {
      messages = await api(`/channels/${srcId}/messages?limit=50`);
    } catch (e) {
      console.warn(`Failed to fetch messages for #${ch.name}:`, e.message);
      continue;
    }

    if (!messages || messages.length === 0) {
      console.log(`   No messages in #${ch.name}.`);
      continue;
    }

    // Check if target already has messages (e.g. from our earlier DDoS test)
    const tgtExisting = await api(`/channels/${tgtId}/messages?limit=5`);
    if (tgtExisting && tgtExisting.length > 0 && ch.name.includes("ᴅᴅᴏꜱ-ᴘʀᴏᴛᴇᴄᴛɪᴏɴ")) {
      console.log(`   #${ch.name} already has ${tgtExisting.length} message(s). Skipping duplicate.`);
      continue;
    }

    // Chronological order: oldest first
    messages.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
    console.log(`   Replicating ${messages.length} message(s)...`);

    for (const msg of messages) {
      // Must have some displayable payload
      if (!msg.content && (!msg.embeds || msg.embeds.length === 0) && (!msg.components || msg.components.length === 0)) {
        continue;
      }

      let payload = {
        allowed_mentions: { parse: [] }
      };

      if (msg.flags) {
        payload.flags = msg.flags;
      }

      if (msg.content) {
        payload.content = remapString(msg.content, channelMap, roleMap);
      }

      if (msg.embeds && msg.embeds.length > 0) {
        payload.embeds = msg.embeds.map(e => {
          const clean = { ...e };
          delete clean.type;
          return deepRemap(clean, channelMap, roleMap);
        });
      }

      if (msg.components && msg.components.length > 0) {
        payload.components = deepRemap(msg.components, channelMap, roleMap);
      }

      try {
        await api(`/channels/${tgtId}/messages`, "POST", payload);
        console.log(`   ✓ Message ${msg.id} replicated.`);
        await sleep(750);
      } catch (err) {
        console.warn(`   ! Error replicating message ${msg.id}: ${err.message}`);
        // If failed with components, try fallback without components
        if (payload.components) {
          try {
            delete payload.components;
            if (!payload.content && (!payload.embeds || payload.embeds.length === 0)) {
              payload.content = "*(Interactive panel available via bot)*";
            }
            await api(`/channels/${tgtId}/messages`, "POST", payload);
            console.log(`   ✓ Replicated with fallback`);
            await sleep(750);
          } catch (err2) {
            console.error(`   Fallback failed: ${err2.message}`);
          }
        }
      }
    }
  }

  console.log("\nServer message replication completed successfully!");
}

run().catch(console.error);
