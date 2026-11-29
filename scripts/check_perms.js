require("dotenv").config();

const TARGET_GUILD_ID = "1468974005238104066";
const TOKEN = process.env.DISCORD_TOKEN;
const headers = { Authorization: `Bot ${TOKEN}`, "Content-Type": "application/json" };

async function check() {
  const roles = await fetch(`https://discord.com/api/v10/guilds/${TARGET_GUILD_ID}/roles`, { headers }).then(r => r.json());
  const everyone = roles.find(r => r.id === TARGET_GUILD_ID);
  const member = roles.find(r => r.name.includes("ɱҽɱႦҽɾ"));

  console.log("@everyone perms:", everyone.permissions);
  console.log("Member role perms:", member.permissions);
}

check();
