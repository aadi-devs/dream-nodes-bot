require("dotenv").config();
const fs = require("fs");

const SOURCE_GUILD_ID = "1573272872737181696";
const TARGET_GUILD_ID = "1468974005238104066";
const TOKEN = process.env.DISCORD_TOKEN;
const headers = { Authorization: `Bot ${TOKEN}`, "Content-Type": "application/json" };

async function run() {
  const [srcRoles, tgtRoles] = await Promise.all([
    fetch(`https://discord.com/api/v10/guilds/${SOURCE_GUILD_ID}/roles`, { headers }).then(r => r.json()),
    fetch(`https://discord.com/api/v10/guilds/${TARGET_GUILD_ID}/roles`, { headers }).then(r => r.json())
  ]);

  srcRoles.sort((a,b) => a.position - b.position);
  console.log("Source Roles by position ascending:");
  srcRoles.forEach(r => console.log(`   pos ${r.position}: ${r.name} (id: ${r.id})`));

  console.log("\nTarget Roles before reordering:");
  tgtRoles.sort((a,b) => a.position - b.position);
  tgtRoles.forEach(r => console.log(`   pos ${r.position}: ${r.name} (id: ${r.id}, managed: ${r.managed})`));
}

run().catch(console.error);
