require("dotenv").config();

const TARGET_GUILD_ID = "1468974005238104066";
const TOKEN = process.env.DISCORD_TOKEN;
const headers = { Authorization: `Bot ${TOKEN}`, "Content-Type": "application/json" };

async function verify() {
  const [guild, roles, channels] = await Promise.all([
    fetch(`https://discord.com/api/v10/guilds/${TARGET_GUILD_ID}`, { headers }).then(r => r.json()),
    fetch(`https://discord.com/api/v10/guilds/${TARGET_GUILD_ID}/roles`, { headers }).then(r => r.json()),
    fetch(`https://discord.com/api/v10/guilds/${TARGET_GUILD_ID}/channels`, { headers }).then(r => r.json())
  ]);

  console.log("=== NEW SERVER AUDIT ===");
  console.log("Server Name:", guild.name);
  console.log("Total Roles:", roles.length);
  console.log("Total Channels:", channels.length);

  const categories = channels.filter(c => c.type === 4).sort((a,b) => a.position - b.position);
  console.log(`\nCategories (${categories.length}):`);
  for (const cat of categories) {
    const subs = channels.filter(c => c.parent_id === cat.id).sort((a,b) => a.position - b.position);
    console.log(`- ${cat.name} (${subs.length} channels)`);
  }
}

verify();
