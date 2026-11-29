require("dotenv").config();
const fs = require("fs");

const TARGET_GUILD_ID = "1468974005238104066";
const OUR_BOT_ID = "1573271779915337811";
const TOKEN = process.env.DISCORD_TOKEN;
const headers = { Authorization: `Bot ${TOKEN}`, "Content-Type": "application/json" };

async function run() {
  const roleMap = JSON.parse(fs.readFileSync("scripts/role_map.json", "utf-8"));
  const validDreamNodesRoleIds = new Set(Object.values(roleMap));

  const [roles, members] = await Promise.all([
    fetch(`https://discord.com/api/v10/guilds/${TARGET_GUILD_ID}/roles`, { headers }).then(r => r.json()),
    fetch(`https://discord.com/api/v10/guilds/${TARGET_GUILD_ID}/members?limit=1000`, { headers }).then(r => r.json())
  ]);

  console.log(`=== AUDIT TARGET SERVER ===`);
  console.log(`Total Roles: ${roles.length}`);
  console.log(`Total Members: ${members.length}`);

  // Classify roles
  const dreamNodesRoles = [];
  const nonDreamNodesRoles = [];

  for (const r of roles) {
    if (r.id === TARGET_GUILD_ID) {
      // @everyone
      continue;
    }
    if (validDreamNodesRoleIds.has(r.id) || r.name.startsWith("⋆｡°✩") || r.name === "Hosting") {
      dreamNodesRoles.push(r);
    } else {
      nonDreamNodesRoles.push(r);
    }
  }

  console.log(`\nDreamNodes Roles to KEEP (${dreamNodesRoles.length}):`);
  dreamNodesRoles.forEach(r => console.log(`   - ${r.name} (${r.id})`));

  console.log(`\nNon-DreamNodes Roles to REMOVE (${nonDreamNodesRoles.length}):`);
  nonDreamNodesRoles.forEach(r => console.log(`   - ${r.name} (${r.id}, managed: ${r.managed})`));

  // Classify members / bots
  const humans = members.filter(m => !m.user.bot);
  const bots = members.filter(m => m.user.bot);
  const thirdPartyBots = bots.filter(m => m.user.id !== OUR_BOT_ID);

  console.log(`\nHumans (${humans.length}) - WILL NOT BE TOUCHED:`);
  humans.forEach(h => console.log(`   - ${h.user.username} (${h.user.id})`));

  console.log(`\nOur Bot:`);
  const ourBotMember = bots.find(b => b.user.id === OUR_BOT_ID);
  if (ourBotMember) {
    console.log(`   - ${ourBotMember.user.username} (${ourBotMember.user.id})`);
  } else {
    console.log(`   - WARNING: Our bot not found in members list!`);
  }

  console.log(`\nThird-party Bots to KICK (${thirdPartyBots.length}):`);
  thirdPartyBots.forEach(b => console.log(`   - ${b.user.username} (${b.user.id})`));
}

run().catch(console.error);
