require("dotenv").config();

const NEW_GUILD_ID = "1468974005238104066";
const BOT_ID = "1573271779915337811";
const TOKEN = process.env.DISCORD_TOKEN;
const headers = { Authorization: `Bot ${TOKEN}`, "Content-Type": "application/json" };

async function syncNickname() {
  console.log("Setting bot nickname to 'DREAM NODES - OFFICIAL' in new server...");
  const res = await fetch(`https://discord.com/api/v10/guilds/${NEW_GUILD_ID}/members/@me`, {
    method: "PATCH",
    headers,
    body: JSON.stringify({
      nick: "DREAM NODES - OFFICIAL"
    })
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Failed to update nickname: ${err}`);
  }

  const updated = await res.json();
  console.log("✓ Successfully updated bot nickname to:", updated.nick);
}

syncNickname().catch(console.error);
