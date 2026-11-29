require("dotenv").config();
const fs = require("fs");

const TARGET_GUILD_ID = "1468974005238104066";
const TOKEN = process.env.DISCORD_TOKEN;
const headers = { Authorization: `Bot ${TOKEN}`, "Content-Type": "application/json" };

const sleep = (ms) => new Promise(res => setTimeout(res, ms));

async function run() {
  const roleMap = JSON.parse(fs.readFileSync("scripts/role_map.json", "utf-8"));
  const validDreamNodesRoleIds = new Set(Object.values(roleMap));

  console.log("--> Fetching current target server roles...");
  const roles = await fetch(`https://discord.com/api/v10/guilds/${TARGET_GUILD_ID}/roles`, { headers }).then(r => r.json());
  console.log(`Total roles in server: ${roles.length}`);

  const rolesToDelete = roles.filter(r => {
    // Keep @everyone
    if (r.id === TARGET_GUILD_ID) return false;
    // Keep bot's Hosting role
    if (r.name === "Hosting") return false;
    // Keep official DreamNodes roles
    if (validDreamNodesRoleIds.has(r.id) || r.name.startsWith("⋆｡°✩")) return false;
    // Keep Discord Server Booster role (managed)
    if (r.managed) return false;
    return true;
  });

  console.log(`Found ${rolesToDelete.length} non-DreamNodes roles to delete.`);

  let deletedCount = 0;
  for (const role of rolesToDelete) {
    console.log(`[${deletedCount + 1}/${rolesToDelete.length}] Deleting role: ${role.name} (${role.id})...`);
    try {
      const res = await fetch(`https://discord.com/api/v10/guilds/${TARGET_GUILD_ID}/roles/${role.id}`, {
        method: "DELETE",
        headers: {
          ...headers,
          "X-Audit-Log-Reason": "Server cleanup: Removing non-DreamNodes legacy role"
        }
      });

      if (res.status === 204) {
        console.log(`   ✓ Deleted ${role.name}`);
        deletedCount++;
      } else if (res.status === 429) {
        const text = await res.text();
        const data = JSON.parse(text);
        const retryAfter = (data.retry_after || 2) * 1000 + 500;
        console.warn(`[429] Rate limited. Waiting ${retryAfter}ms...`);
        await sleep(retryAfter);
        await fetch(`https://discord.com/api/v10/guilds/${TARGET_GUILD_ID}/roles/${role.id}`, {
          method: "DELETE",
          headers
        });
        deletedCount++;
      } else {
        const text = await res.text();
        console.error(`   ✗ Failed to delete ${role.name} (${res.status}): ${text}`);
      }
    } catch (err) {
      console.error(`   ✗ Error deleting ${role.name}:`, err.message);
    }

    await sleep(400);
  }

  console.log(`\nRole cleanup complete! Deleted ${deletedCount} non-DreamNodes roles.`);
}

run().catch(console.error);
