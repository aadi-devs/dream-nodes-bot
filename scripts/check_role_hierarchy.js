require("dotenv").config();

const TARGET_GUILD_ID = "1468974005238104066";
const OUR_BOT_ID = "1573271779915337811";
const TOKEN = process.env.DISCORD_TOKEN;
const headers = { Authorization: `Bot ${TOKEN}`, "Content-Type": "application/json" };

async function check() {
  const [roles, ourMember] = await Promise.all([
    fetch(`https://discord.com/api/v10/guilds/${TARGET_GUILD_ID}/roles`, { headers }).then(r => r.json()),
    fetch(`https://discord.com/api/v10/guilds/${TARGET_GUILD_ID}/members/${OUR_BOT_ID}`, { headers }).then(r => r.json())
  ]);

  roles.sort((a,b) => b.position - a.position);
  console.log("Our bot roles:", ourMember.roles);

  const ourRoles = roles.filter(r => ourMember.roles.includes(r.id));
  console.log("Our roles details:", ourRoles.map(r => `${r.name} (pos: ${r.position})`));

  const maxOurPos = Math.max(...ourRoles.map(r => r.position));
  console.log("Our maximum role position:", maxOurPos);

  const higherRoles = roles.filter(r => r.position > maxOurPos);
  console.log(`Roles higher than our bot (${higherRoles.length}):`);
  higherRoles.forEach(r => console.log(`   - ${r.name} (pos: ${r.position}, managed: ${r.managed})`));
}

check();
