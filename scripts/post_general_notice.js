require("dotenv").config();

const GENERAL_CHANNEL_ID = "1574120435828662512"; // ✦・ɢᴇɴᴇʀᴀʟ-ᴄʜᴀᴛ in first server
const NEW_SERVER_INVITE = "https://discord.gg/TDsB58e2tK";
const TOKEN = process.env.DISCORD_TOKEN;
const headers = { Authorization: `Bot ${TOKEN}`, "Content-Type": "application/json" };

async function postGeneralNotice() {
  console.log(`Posting notice to general chat #${GENERAL_CHANNEL_ID}...`);

  const payload = {
    flags: 32768,
    components: [
      {
        type: 17,
        accent_color: 0x4f46e5,
        components: [
          {
            type: 10,
            content: "### <a:announce:1574104273069932626> **DREAM NODES HAS MOVED TO A NEW SERVER!**\n> We have upgraded and migrated all operations, active tickets, and chat to our new main Discord server.\n> Please join using the link below to stay connected!"
          },
          {
            type: 1,
            components: [
              {
                type: 2,
                style: 5,
                label: "Join New Official Server 🚀",
                url: NEW_SERVER_INVITE,
                emoji: { name: "🚀" }
              }
            ]
          }
        ]
      }
    ]
  };

  const res = await fetch(`https://discord.com/api/v10/channels/${GENERAL_CHANNEL_ID}/messages`, {
    method: "POST",
    headers,
    body: JSON.stringify(payload)
  });

  if (res.ok) {
    const msg = await res.json();
    console.log("General chat migration notice posted! ID:", msg.id);
  } else {
    console.warn("Failed to post to general chat:", await res.text());
  }
}

postGeneralNotice().catch(console.error);
