require("dotenv").config();

const OLD_GUILD_ID = "1573272872737181696";
const NEW_GUILD_ID = "1468974005238104066";
const BOT_ID = "1573271779915337811";
const TOKEN = process.env.DISCORD_TOKEN;
const headers = { Authorization: `Bot ${TOKEN}`, "Content-Type": "application/json" };

async function check() {
  const [oldMember, newMember, oldRoles, newRoles] = await Promise.all([
    fetch(`https://discord.com/api/v10/guilds/${OLD_GUILD_ID}/members/${BOT_ID}`, { headers }).then(r => r.json()),
    fetch(`https://discord.com/api/v10/guilds/${NEW_GUILD_ID}/members/${BOT_ID}`, { headers }).then(r => r.json()),
    fetch(`https://discord.com/api/v10/guilds/${OLD_GUILD_ID}/roles`, { headers }).then(r => r.json()),
    fetch(`https://discord.com/api/v10/guilds/${NEW_GUILD_ID}/roles`, { headers }).then(r => r.json())
  ]);

  console.log("OLD SERVER Bot Roles:");
  for (const rId of oldMember.roles) {
    const r = oldRoles.find(x => x.id === rId);
    console.log(`- ${r.name} (color: #${r.color.toString(16)}, pos: ${r.position})`);
  }

  console.log("\nNEW SERVER Bot Roles:");
  for (const rId of newMember.roles) {
    const r = newRoles.find(x => x.id === rId);
    console.log(`- ${r.name} (color: #${r.color.toString(16)}, pos: ${r.position})`);
  }
}

check().catch(console.error);
