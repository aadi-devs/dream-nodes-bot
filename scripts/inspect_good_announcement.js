require("dotenv").config();

const TOKEN = process.env.DISCORD_TOKEN;
const headers = { Authorization: `Bot ${TOKEN}`, "Content-Type": "application/json" };

async function check() {
  const m = await fetch("https://discord.com/api/v10/channels/1573337308529434756/messages/1576156147914645538", { headers }).then(r => r.json());
  console.log("Flags:", m.flags);
  console.log("Embeds length:", m.embeds ? m.embeds.length : 0);
  console.log("Components length:", m.components ? m.components.length : 0);
  console.log("Content:", m.content);
  console.log("Components structure:", JSON.stringify(m.components, null, 2));
}

check().catch(console.error);
