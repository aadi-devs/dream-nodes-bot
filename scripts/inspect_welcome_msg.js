require("dotenv").config();
const TOKEN = process.env.DISCORD_TOKEN;
const headers = { Authorization: `Bot ${TOKEN}`, "Content-Type": "application/json" };

async function check() {
  const msgs = await fetch("https://discord.com/api/v10/channels/1573337290502176848/messages?limit=5", { headers }).then(r => r.json());
  for (const m of msgs) {
    console.log(`Msg ID: ${m.id}, Author: ${m.author.username}, Type: ${m.type}`);
    console.log("Content:", m.content);
    console.log("Embeds count:", m.embeds ? m.embeds.length : 0);
    console.log("Components count:", m.components ? m.components.length : 0);
    if (m.components) console.log("Components:", JSON.stringify(m.components));
  }
}

check();
