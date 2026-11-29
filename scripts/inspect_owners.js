require("dotenv").config();

const SOURCE_GUILD_ID = "1573272872737181696";
const TARGET_GUILD_ID = "1468974005238104066";
const TOKEN = process.env.DISCORD_TOKEN;
const headers = { Authorization: `Bot ${TOKEN}`, "Content-Type": "application/json" };

async function get(path) {
  const res = await fetch(`https://discord.com/api/v10${path}`, { headers });
  return res.json();
}

async function run() {
  const [srcGuild, tgtGuild] = await Promise.all([
    get(`/guilds/${SOURCE_GUILD_ID}`),
    get(`/guilds/${TARGET_GUILD_ID}`),
  ]);

  console.log("Source Owner:", srcGuild.owner_id);
  console.log("Target Owner:", tgtGuild.owner_id);
  console.log("Same Owner?", srcGuild.owner_id === tgtGuild.owner_id);
  console.log("Target Name:", tgtGuild.name);
}

run().catch(console.error);
