require("dotenv").config();

const SOURCE_GUILD_ID = "1573272872737181696";
const TARGET_GUILD_ID = "1468974005238104066";
const TOKEN = process.env.DISCORD_TOKEN;
const headers = { Authorization: `Bot ${TOKEN}`, "Content-Type": "application/json" };

async function get(path) {
  const res = await fetch(`https://discord.com/api/v10${path}`, { headers });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`GET ${path} failed (${res.status}): ${err}`);
  }
  return res.json();
}

async function run() {
  const [srcGuild, tgtGuild, srcRoles, tgtRoles, srcChannels, tgtChannels, srcEmojis, tgtEmojis] = await Promise.all([
    get(`/guilds/${SOURCE_GUILD_ID}`),
    get(`/guilds/${TARGET_GUILD_ID}`),
    get(`/guilds/${SOURCE_GUILD_ID}/roles`),
    get(`/guilds/${TARGET_GUILD_ID}/roles`),
    get(`/guilds/${SOURCE_GUILD_ID}/channels`),
    get(`/guilds/${TARGET_GUILD_ID}/channels`),
    get(`/guilds/${SOURCE_GUILD_ID}/emojis`),
    get(`/guilds/${TARGET_GUILD_ID}/emojis`),
  ]);

  console.log("=== SOURCE SERVER ===");
  console.log("Name:", srcGuild.name);
  console.log("Roles count:", srcRoles.length);
  console.log("Channels count:", srcChannels.length);
  console.log("Emojis count:", srcEmojis.length);

  console.log("\n=== TARGET SERVER ===");
  console.log("Name:", tgtGuild.name);
  console.log("Roles count:", tgtRoles.length);
  console.log("Channels count:", tgtChannels.length);
  console.log("Existing Target Channels:", tgtChannels.map(c => `${c.name} (${c.type})`).join(", "));
  console.log("Emojis count:", tgtEmojis.length);
}

run().catch(console.error);
