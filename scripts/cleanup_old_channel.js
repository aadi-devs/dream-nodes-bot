require("dotenv").config();

const TARGET_GUILD_ID = "1468974005238104066";
const TOKEN = process.env.DISCORD_TOKEN;
const headers = { Authorization: `Bot ${TOKEN}`, "Content-Type": "application/json" };

async function cleanupOldCommunityChannel() {
  const fs = require("fs");
  const channelMap = JSON.parse(fs.readFileSync("scripts/channel_map.json", "utf-8"));

  // Find target announcement and rules channels
  const srcAnnounceId = "1573337308529434756"; // 𖹭ᐟ・ᴀɴɴᴏᴜɴᴄᴇᴍᴇɴᴛꜱ
  const srcTermsId = "1573335345758863412"; // 𖹭ᐟ・ᴛᴇʀᴍꜱ-ᴀɴᴅ-ʀᴇꜰᴜɴᴅ-ᴘᴏʟɪᴄʏ

  const tgtAnnounceId = channelMap[srcAnnounceId];
  const tgtTermsId = channelMap[srcTermsId];

  console.log("Updating community channels on target guild...");
  try {
    const patchRes = await fetch(`https://discord.com/api/v10/guilds/${TARGET_GUILD_ID}`, {
      method: "PATCH",
      headers,
      body: JSON.stringify({
        public_updates_channel_id: tgtAnnounceId,
        rules_channel_id: tgtTermsId
      })
    });
    console.log("Community channels patch status:", patchRes.status);

    // Now try deleting the old channel
    const delRes = await fetch(`https://discord.com/api/v10/channels/1469559153864347820`, {
      method: "DELETE",
      headers
    });
    console.log("Old announcement channel delete status:", delRes.status);
  } catch (err) {
    console.error("Cleanup error:", err);
  }
}

cleanupOldCommunityChannel();
