require("dotenv").config();

const SOURCE_GUILD_ID = "1573272872737181696";
const TOKEN = process.env.DISCORD_TOKEN;
const headers = { Authorization: `Bot ${TOKEN}`, "Content-Type": "application/json" };

async function run() {
  const [channels, roles] = await Promise.all([
    fetch(`https://discord.com/api/v10/guilds/${SOURCE_GUILD_ID}/channels`, { headers }).then(r => r.json()),
    fetch(`https://discord.com/api/v10/guilds/${SOURCE_GUILD_ID}/roles`, { headers }).then(r => r.json())
  ]);

  const categories = channels.filter(c => c.type === 4).sort((a,b) => a.position - b.position);
  console.log(`Source Categories (${categories.length}):`);
  for (const cat of categories) {
    const subs = channels.filter(c => c.parent_id === cat.id).sort((a,b) => a.position - b.position);
    console.log(`[Category] ${cat.name} (${subs.length} channels)`);
    subs.forEach(s => console.log(`   - [${s.type}] ${s.name}`));
  }

  const orphaned = channels.filter(c => !c.parent_id && c.type !== 4).sort((a,b) => a.position - b.position);
  if (orphaned.length > 0) {
    console.log(`\nNo Category (${orphaned.length}):`);
    orphaned.forEach(s => console.log(`   - [${s.type}] ${s.name}`));
  }

  console.log(`\nSource Roles (${roles.length}):`);
  roles.sort((a,b) => b.position - a.position).forEach(r => console.log(`   - ${r.name} (color: ${r.color}, hoist: ${r.hoist}, perms: ${r.permissions})`));
}

run().catch(console.error);
