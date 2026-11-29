require("dotenv").config();

const SOURCE_GUILD_ID = "1573272872737181696";
const TARGET_GUILD_ID = "1468974005238104066";
const TOKEN = process.env.DISCORD_TOKEN;

async function check() {
  const headers = { Authorization: `Bot ${TOKEN}`, "Content-Type": "application/json" };
  
  const srcRes = await fetch(`https://discord.com/api/v10/guilds/${SOURCE_GUILD_ID}?with_counts=true`, { headers });
  const srcGuild = await srcRes.json();
  console.log("Source Guild:", srcGuild.name, "| ID:", srcGuild.id);

  const tgtRes = await fetch(`https://discord.com/api/v10/guilds/${TARGET_GUILD_ID}?with_counts=true`, { headers });
  const tgtGuild = await tgtRes.json();
  console.log("Target Guild:", tgtGuild.name, "| ID:", tgtGuild.id);
}

check().catch(console.error);
