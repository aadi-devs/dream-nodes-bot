require("dotenv").config();
const fs = require("fs");

const SOURCE_GUILD_ID = "1573272872737181696";
const TARGET_GUILD_ID = "1468974005238104066";
const TOKEN = process.env.DISCORD_TOKEN;
const headers = { Authorization: `Bot ${TOKEN}`, "Content-Type": "application/json" };

async function reorder() {
  const roleMap = JSON.parse(fs.readFileSync("scripts/role_map.json", "utf-8"));

  const [srcRoles, tgtRoles] = await Promise.all([
    fetch(`https://discord.com/api/v10/guilds/${SOURCE_GUILD_ID}/roles`, { headers }).then(r => r.json()),
    fetch(`https://discord.com/api/v10/guilds/${TARGET_GUILD_ID}/roles`, { headers }).then(r => r.json())
  ]);

  // Sort source roles ascending by position
  const srcSorted = srcRoles
    .filter(r => r.id !== SOURCE_GUILD_ID && !r.managed && r.name !== "Hosting")
    .sort((a,b) => a.position - b.position);

  // We assign positions starting from 1 upwards
  const reorderPayload = [];
  srcSorted.forEach((srcRole, idx) => {
    const tgtRoleId = roleMap[srcRole.id];
    if (tgtRoleId) {
      reorderPayload.push({
        id: tgtRoleId,
        position: idx + 1
      });
    }
  });

  console.log(`Sending role reorder payload for ${reorderPayload.length} roles...`);
  const res = await fetch(`https://discord.com/api/v10/guilds/${TARGET_GUILD_ID}/roles`, {
    method: "PATCH",
    headers,
    body: JSON.stringify(reorderPayload)
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Failed to reorder roles (${res.status}): ${err}`);
  }

  const updatedRoles = await res.json();
  console.log("Successfully reordered roles! New order top-to-bottom:");
  updatedRoles
    .sort((a,b) => b.position - a.position)
    .forEach(r => console.log(`   pos ${r.position}: ${r.name}`));
}

reorder().catch(console.error);
