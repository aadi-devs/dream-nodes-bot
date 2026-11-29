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
    throw new Error(`${method} ${path} failed (${res.status}): ${text}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

async function syncProfile() {
  console.log("--> Fetching source guild profile...");
  const srcGuild = await api(`/guilds/${SOURCE_GUILD_ID}`);
  console.log("Source Guild Name:", srcGuild.name);
  console.log("Source Guild Icon Hash:", srcGuild.icon);

  let iconData = null;
  if (srcGuild.icon) {
    const ext = srcGuild.icon.startsWith("a_") ? "gif" : "png";
    const iconUrl = `https://cdn.discordapp.com/icons/${SOURCE_GUILD_ID}/${srcGuild.icon}.${ext}?size=512`;
    console.log("Fetching icon from:", iconUrl);
    const imgRes = await fetch(iconUrl);
    if (imgRes.ok) {
      const buf = await imgRes.arrayBuffer();
      const b64 = Buffer.from(buf).toString("base64");
      const mime = ext === "gif" ? "image/gif" : "image/png";
      iconData = `data:${mime};base64,${b64}`;
    }
  }

  const patchBody = {
    name: srcGuild.name
  };
  if (iconData) {
    patchBody.icon = iconData;
  }

  console.log("--> Updating target guild name and icon...");
  const updated = await api(`/guilds/${TARGET_GUILD_ID}`, "PATCH", patchBody);
  console.log("Target Guild updated:", updated.name);
}

async function cloneRoles() {
  console.log("--> Fetching source and target roles...");
  const srcRoles = await api(`/guilds/${SOURCE_GUILD_ID}/roles`);
  const tgtRoles = await api(`/guilds/${TARGET_GUILD_ID}/roles`);

  // Target @everyone role
  const tgtEveryone = tgtRoles.find(r => r.id === TARGET_GUILD_ID);
  const srcEveryone = srcRoles.find(r => r.id === SOURCE_GUILD_ID);

  if (tgtEveryone && srcEveryone) {
    console.log("--> Syncing @everyone permissions...");
    await api(`/guilds/${TARGET_GUILD_ID}/roles/${TARGET_GUILD_ID}`, "PATCH", {
      permissions: srcEveryone.permissions
    });
    console.log("@everyone permissions synced.");
  }

  // Filter out @everyone, bot integration roles, and managed roles from source
  // We want to create roles from lowest position to highest (or highest to lowest)
  // Sorted ascending by position so when created, higher position roles go on top
  const rolesToClone = srcRoles
    .filter(r => r.id !== SOURCE_GUILD_ID && !r.managed && r.name !== "Hosting")
    .sort((a, b) => a.position - b.position);

  const roleMap = {}; // srcRoleId -> tgtRoleId

  // Check if roles with same name already exist in target
  for (const srcRole of rolesToClone) {
    const existing = tgtRoles.find(r => r.name === srcRole.name && !r.managed);
    if (existing) {
      console.log(`Role '${srcRole.name}' already exists in target (ID: ${existing.id}). Updating...`);
      const updated = await api(`/guilds/${TARGET_GUILD_ID}/roles/${existing.id}`, "PATCH", {
        name: srcRole.name,
        color: srcRole.color,
        hoist: srcRole.hoist,
        mentionable: srcRole.mentionable,
        permissions: srcRole.permissions
      });
      roleMap[srcRole.id] = updated.id;
    } else {
      console.log(`Creating role '${srcRole.name}' in target...`);
      try {
        const created = await api(`/guilds/${TARGET_GUILD_ID}/roles`, "POST", {
          name: srcRole.name,
          color: srcRole.color,
          hoist: srcRole.hoist,
          mentionable: srcRole.mentionable,
          permissions: srcRole.permissions
        });
        roleMap[srcRole.id] = created.id;
        console.log(`   -> Created ID: ${created.id}`);
      } catch (err) {
        console.error(`Failed to create role '${srcRole.name}':`, err.message);
      }
    }
    await sleep(400);
  }

  // Save roleMap for channel permission overwrites
  const mapPath = path.join(__dirname, "role_map.json");
  fs.writeFileSync(mapPath, JSON.stringify(roleMap, null, 2));
  console.log(`Role mapping saved to ${mapPath} (${Object.keys(roleMap).length} mapped roles).`);
}

async function run() {
  await syncProfile();
  await cloneRoles();
}

run().catch(console.error);
