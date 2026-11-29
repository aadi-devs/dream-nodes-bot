require("dotenv").config();

const OLD_GUILD_ID = "1573272872737181696";
const NEW_GUILD_ID = "1468974005238104066";
const BOT_ID = "1573271779915337811";
const TOKEN = process.env.DISCORD_TOKEN;
const headers = { Authorization: `Bot ${TOKEN}`, "Content-Type": "application/json" };

async function check() {
  const [oldMember, newMember] = await Promise.all([
    fetch(`https://discord.com/api/v10/guilds/${OLD_GUILD_ID}/members/${BOT_ID}`, { headers }).then(r => r.json()),
    fetch(`https://discord.com/api/v10/guilds/${NEW_GUILD_ID}/members/${BOT_ID}`, { headers }).then(r => r.json())
  ]);

  console.log("=== OLD SERVER BOT PROFILE ===");
  console.log("Nickname:", JSON.stringify(oldMember.nick));
  console.log("Char codes:", [...(oldMember.nick || "")].map(c => c.charCodeAt(0)));
  console.log("User Global Name:", oldMember.user.global_name);
  console.log("User Username:", oldMember.user.username);
  console.log("Guild Avatar:", oldMember.avatar);

  console.log("\n=== NEW SERVER BOT PROFILE ===");
  console.log("Nickname:", newMember.nick);
  console.log("User Global Name:", newMember.user.global_name);
  console.log("User Username:", newMember.user.username);
  console.log("Guild Avatar:", newMember.avatar);
}

check().catch(console.error);
