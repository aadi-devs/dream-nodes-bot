require("dotenv").config();
const fs = require("fs");

const SOURCE_GUILD_ID = "1573272872737181696";
const TARGET_GUILD_ID = "1468974005238104066";
const TOKEN = process.env.DISCORD_TOKEN;
const headers = { Authorization: `Bot ${TOKEN}`, "Content-Type": "application/json" };

const sleep = (ms) => new Promise(res => setTimeout(res, ms));

async function fetchAllMembers(guildId) {
  let members = [];
  let after = "0";
  while (true) {
    const res = await fetch(`https://discord.com/api/v10/guilds/${guildId}/members?limit=1000&after=${after}`, { headers });
    if (!res.ok) break;
    const chunk = await res.json();
    if (!chunk || chunk.length === 0) break;
    members.push(...chunk);
    if (chunk.length < 1000) break;
    after = chunk[chunk.length - 1].user.id;
  }
  return members;
}

async function run() {
  const roleMap = JSON.parse(fs.readFileSync("scripts/role_map.json", "utf-8"));
  const memberRoleId = roleMap['1573412782202818660']; // ⋆｡°✩ ɱҽɱႦҽɾ ✩°｡⋆

  console.log("--> Fetching source server members...");
  const srcMembers = await fetchAllMembers(SOURCE_GUILD_ID);
  console.log(`Source server members: ${srcMembers.length}`);

  console.log("--> Fetching target server members...");
  const tgtMembers = await fetchAllMembers(TARGET_GUILD_ID);
  console.log(`Target server members: ${tgtMembers.length}`);

  const tgtMemberMap = new Map(tgtMembers.map(m => [m.user.id, m]));

  // 1. Sync roles for users who were in the source server
  console.log("\n--> 1. Syncing roles for members who exist in both servers...");
  for (const srcM of srcMembers) {
    const tgtM = tgtMemberMap.get(srcM.user.id);
    if (!tgtM) continue;

    // Map source roles to target roles
    const desiredTargetRoles = new Set(tgtM.roles || []);
    for (const rId of srcM.roles) {
      if (roleMap[rId]) {
        desiredTargetRoles.add(roleMap[rId]);
      }
    }

    // Always include Member role for humans
    if (!srcM.user.bot) {
      desiredTargetRoles.add(memberRoleId);
    }

    const rolesArray = Array.from(desiredTargetRoles);
    console.log(`Syncing roles for ${srcM.user.username} (${rolesArray.length} roles)...`);
    try {
      await fetch(`https://discord.com/api/v10/guilds/${TARGET_GUILD_ID}/members/${srcM.user.id}`, {
        method: "PATCH",
        headers,
        body: JSON.stringify({ roles: rolesArray })
      });
      await sleep(350);
    } catch (e) {
      console.warn(`Failed to sync roles for ${srcM.user.username}:`, e.message);
    }
  }

  // 2. Assign Member role to all human members in target server
  console.log(`\n--> 2. Assigning '⋆｡°✩ ɱҽɱႦҽɾ ✩°｡⋆' to all members...`);
  let assignedCount = 0;
  for (const m of tgtMembers) {
    if (m.user.bot) continue; // Skip bots

    if (!m.roles.includes(memberRoleId)) {
      try {
        const res = await fetch(`https://discord.com/api/v10/guilds/${TARGET_GUILD_ID}/members/${m.user.id}/roles/${memberRoleId}`, {
          method: "PUT",
          headers: {
            ...headers,
            "X-Audit-Log-Reason": "Server onboarding: Assign Member role"
          }
        });

        if (res.status === 204) {
          assignedCount++;
          if (assignedCount % 25 === 0) {
            console.log(`   Assigned Member role to ${assignedCount} members so far...`);
          }
        } else if (res.status === 429) {
          const text = await res.text();
          let waitTime = 2000;
          try {
            const data = JSON.parse(text);
            waitTime = (data.retry_after || 2) * 1000 + 300;
          } catch(e) {}
          console.warn(`[429] Rate limit hit. Waiting ${waitTime}ms...`);
          await sleep(waitTime);
          // Retry
          await fetch(`https://discord.com/api/v10/guilds/${TARGET_GUILD_ID}/members/${m.user.id}/roles/${memberRoleId}`, {
            method: "PUT",
            headers
          });
          assignedCount++;
        }
        await sleep(350);
      } catch (err) {
        console.warn(`Failed for ${m.user.username}:`, err.message);
      }
    }
  }

  console.log(`\nAll done! Total member roles assigned: ${assignedCount}`);
}

run().catch(console.error);
