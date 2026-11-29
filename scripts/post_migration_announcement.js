require("dotenv").config();

const SOURCE_GUILD_ID = "1573272872737181696";
const ANNOUNCEMENT_CHANNEL_ID = "1573337308529434756"; // 𖹭ᐟ・ᴀɴɴᴏᴜɴᴄᴇᴍᴇɴᴛꜱ
const NEW_SERVER_INVITE = "https://discord.gg/TDsB58e2tK";
const TOKEN = process.env.DISCORD_TOKEN;
const headers = { Authorization: `Bot ${TOKEN}`, "Content-Type": "application/json" };

async function postAnnouncement() {
  console.log(`Posting migration announcement to #${ANNOUNCEMENT_CHANNEL_ID}...`);

  const payload = {
    flags: 32768, // Components V2
    components: [
      {
        type: 10, // Text for ping
        content: "@everyone"
      },
      {
        type: 17, // Container
        accent_color: 0x4f46e5, // Indigo / DreamNodes Purple-Blue
        components: [
          {
            type: 10, // Text Display
            content: "# <a:announce:1574104273069932626> **WE HAVE SWITCHED SERVERS!** <a:blue_flash_gn:1574104336735141938>\n## <:verified_blue:1574105164246159515> **PLEASE MIGRATE TO OUR NEW MAIN COMMUNITY SERVER**\n\n> <a:crystal:1574104488191463444> **Attention all Dream Nodes Members, Clients & Partners!**\n> We have officially upgraded and switched our main operations to our newly expanded Discord server! All future updates, active ticket support, DDoS-protected hosting plans, community events, and giveaways will take place exclusively in the new server."
          },
          {
            type: 14, // Separator
            spacing: 1,
            divider: true
          },
          {
            type: 10,
            content: "### <:security:1574105191060475965> **WHAT YOU NEED TO DO:**\n> <a:animatedarrowbluelite:1574104177334816849> **1. Join Immediately:** Click the button below to join the new main server.\n> <a:animatedarrowbluelite:1574104177334816849> **2. Existing Roles & Clients:** All your staff and client roles are being preserved!\n> <a:animatedarrowbluelite:1574104177334816849> **3. Ticket Support:** Need help or placing a new order? Head to <#1576498808685076601> on the new server.\n> <a:animatedarrowbluelite:1574104177334816849> **4. Old Server Notice:** This server will soon become read-only."
          },
          {
            type: 14,
            spacing: 1,
            divider: true
          },
          {
            type: 1, // Action Row
            components: [
              {
                type: 2, // Button
                style: 5, // Link
                label: "Join New Official Server 🚀",
                url: NEW_SERVER_INVITE,
                emoji: {
                  name: "🚀"
                }
              },
              {
                type: 2,
                style: 5,
                label: "Visit DreamNodes Cloud",
                url: "https://www.dreamnodes.cloud",
                emoji: {
                  name: "🌐"
                }
              }
            ]
          },
          {
            type: 10,
            content: "-# <a:sparkles_sparkles:1574105051037831391> Dream Nodes Official Migration • Permanent Invite: https://discord.gg/TDsB58e2tK"
          }
        ]
      }
    ]
  };

  const res = await fetch(`https://discord.com/api/v10/channels/${ANNOUNCEMENT_CHANNEL_ID}/messages`, {
    method: "POST",
    headers,
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Failed to post message (${res.status}): ${err}`);
  }

  const msg = await res.json();
  console.log("Migration announcement successfully posted! Message ID:", msg.id);
}

postAnnouncement().catch(console.error);
