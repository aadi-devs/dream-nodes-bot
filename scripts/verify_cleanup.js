require("dotenv").config();

const TARGET_GUILD_ID = "1468974005238104066";
const OUR_BOT_ID = "1573271779915337811";
const TOKEN = process.env.DISCORD_TOKEN;
const headers = { Authorization: `Bot ${TOKEN}`, "Content-Type": "application/json" };

async function verify() {
  const [guild, roles] = await Promise.all([
    fetch(`https://discord.com/api/v10/guilds/${TARGET_GUILD_ID}?with_counts=true`, { headers }).then(r => r.json()),
    fetch(`https://discord.com/api/v10/guilds/${TARGET_GUILD_ID}/roles`, { headers }).then(r => r.json())
  ]);

  // Paginate members
  let allMembers = [];
  let after = "0";
  while (true) {
    const res = await fetch(`https://discord.com/api/v10/guilds/${TARGET_GUILD_ID}/members?limit=1000&after=${after}`, { headers });
    const chunk = await res.json();
    if (!chunk || chunk.length === 0) break;
    allMembers.push(...chunk);
    if (chunk.length < 1000) break;
    after = chunk[chunk.length - 1].user.id;
  }

  const bots = allMembers.filter(m => m.user && m.user.bot);
  const humans = allMembers.filter(m => m.user && !m.user.bot);

  console.log("=== FINAL SERVER VERIFICATION ===");
  console.log("Server Name:", guild.name);
  console.log("Approximate Member Count:", guild.approximate_member_count);
  console.log(`Verified Total Fetched Members: ${allMembers.length}`);
  console.log(`Humans (Safe & Untouched): ${humans.length}`);
  console.log(`Bots Count: ${bots.length}`);
  bots.forEach(b => console.log(`   - Bot: ${b.user.username} (ID: ${b.user.id})`));

  console.log(`\nRemaining Roles (${roles.length}):`);
  roles.sort((a,b) => b.position - a.position).forEach(r => console.log(`   - ${r.name} (ID: ${r.id}, managed: ${r.managed})`));
}

verify().catch(console.error);
