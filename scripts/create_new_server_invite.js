require("dotenv").config();

const TARGET_GUILD_ID = "1468974005238104066";
const TOKEN = process.env.DISCORD_TOKEN;
const headers = { Authorization: `Bot ${TOKEN}`, "Content-Type": "application/json" };

async function getOrCreateInvite() {
  // Try finding existing invites first
  const existingInvites = await fetch(`https://discord.com/api/v10/guilds/${TARGET_GUILD_ID}/invites`, { headers }).then(r => r.json());
  
  if (Array.isArray(existingInvites) && existingInvites.length > 0) {
    const perm = existingInvites.find(inv => inv.max_age === 0) || existingInvites[0];
    console.log("Found existing invite:", `https://discord.gg/${perm.code}`);
    return `https://discord.gg/${perm.code}`;
  }

  // Otherwise create a permanent invite in welcome or general
  const channels = await fetch(`https://discord.com/api/v10/guilds/${TARGET_GUILD_ID}/channels`, { headers }).then(r => r.json());
  const welcome = channels.find(c => c.name.includes("ᴡᴇʟᴄᴏᴍᴇ") || c.name.includes("welcome")) ||
                  channels.find(c => c.type === 0);

  if (!welcome) {
    throw new Error("No suitable channel found to create invite!");
  }

  console.log(`Creating permanent invite in #${welcome.name} (${welcome.id})...`);
  const invRes = await fetch(`https://discord.com/api/v10/channels/${welcome.id}/invites`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      max_age: 0, // Never expire
      max_uses: 0, // Unlimited uses
      unique: false
    })
  });

  if (!invRes.ok) {
    const err = await invRes.text();
    throw new Error(`Failed to create invite: ${err}`);
  }

  const invite = await invRes.json();
  const inviteUrl = `https://discord.gg/${invite.code}`;
  console.log("Created new permanent invite:", inviteUrl);
  return inviteUrl;
}

getOrCreateInvite().catch(console.error);
