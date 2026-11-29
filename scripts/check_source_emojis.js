require("dotenv").config();

const SOURCE_GUILD_ID = "1573272872737181696";
const TOKEN = process.env.DISCORD_TOKEN;
const headers = { Authorization: `Bot ${TOKEN}`, "Content-Type": "application/json" };

async function check() {
  const emojis = await fetch(`https://discord.com/api/v10/guilds/${SOURCE_GUILD_ID}/emojis`, { headers }).then(r => r.json());
  console.log(`Total source emojis: ${emojis.length}`);
  for (const e of emojis) {
    console.log(`${e.name}: <${e.animated ? "a" : ""}:${e.name}:${e.id}>`);
  }
}

check().catch(console.error);
