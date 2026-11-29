require("dotenv").config();

const TARGET_GUILD_ID = "1468974005238104066";
const TOKEN = process.env.DISCORD_TOKEN;
const headers = { Authorization: `Bot ${TOKEN}`, "Content-Type": "application/json" };

async function run() {
  const me = await fetch(`https://discord.com/api/v10/users/@me`, { headers }).then(r => r.json());
  const member = await fetch(`https://discord.com/api/v10/guilds/${TARGET_GUILD_ID}/members/${me.id}`, { headers }).then(r => r.json());
  const roles = await fetch(`https://discord.com/api/v10/guilds/${TARGET_GUILD_ID}/roles`, { headers }).then(r => r.json());

  console.log("Bot User:", me.username, me.id);
  console.log("Bot Member Roles:", member.roles);
  const botRoles = roles.filter(r => member.roles.includes(r.id));
  console.log("Bot Roles in Target:", botRoles.map(r => `${r.name} (perms: ${r.permissions})`));
}

run().catch(console.error);
