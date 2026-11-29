require("dotenv").config();

const SOURCE_GUILD_ID = "1573272872737181696";
const ANNOUNCEMENT_CHANNEL_ID = "1573337308529434756";
const GENERAL_CHANNEL_ID = "1574120435828662512";
const BAD_ANNOUNCE_ID = "1576526209196625963";
const BAD_GENERAL_ID = "1576526313181814825";

const NEW_SERVER_INVITE = "https://discord.gg/TDsB58e2tK";
const TOKEN = process.env.DISCORD_TOKEN;
const headers = { Authorization: `Bot ${TOKEN}`, "Content-Type": "application/json" };

async function fix() {
  console.log("--> Deleting old flawed announcement messages...");
  await fetch(`https://discord.com/api/v10/channels/${ANNOUNCEMENT_CHANNEL_ID}/messages/${BAD_ANNOUNCE_ID}`, {
    method: "DELETE",
    headers
  }).catch(() => null);

  await fetch(`https://discord.com/api/v10/channels/${GENERAL_CHANNEL_ID}/messages/${BAD_GENERAL_ID}`, {
    method: "DELETE",
    headers
  }).catch(() => null);

  console.log("--> Building pure Components V2 Container with verified emojis...");

  // Exactly matching the structure from the Dream Shield V2 container
  const v2Payload = {
    flags: 32768,
    components: [
      {
        type: 17, // Top-level borderless container
        components: [
          {
            type: 10,
            content: "# <a:dn_anim_2:1574104149631701133> **WE HAVE SWITCHED SERVERS!** <a:blue_flash_gn:1574104336735141938>\n## <:shield:1574105318617518080> **PLEASE MIGRATE TO OUR NEW OFFICIAL SERVER** <a:dn_anim_13:1574104195999596615>\n\n> <a:hrcx_star:1574104660258586705> **Attention all Dream Nodes Members, Clients & Partners!**\n> We have officially upgraded and switched all operations to our new expanded Discord server! To continue receiving active ticket support, hosting plans, node announcements, and giveaways, join the new server now."
          },
          {
            type: 14,
            spacing: 1,
            divider: true
          },
          {
            type: 10,
            content: "### <a:crystal:1574104488191463444> **WHY THE UPGRADE?** <a:clouds_gif:1574104444617097276>\n> <a:animatedarrowbluelite:1574104177334816849> **1,000+ Member Capacity & Active Community**\n> We have merged and expanded to support our growing customer base.\n> \n> <a:animatedarrowbluelite:1574104177334816849> **Dream Shield™ 14 Tbps+ DDoS Protection**\n> Upgraded line-rate Anycast mitigation powered by Cloudflare Magic Transit across 330+ global PoPs.\n> \n> <a:animatedarrowbluelite:1574104177334816849> **Preserved Roles & Client Access**\n> All existing client and staff roles are transferred over to the new server!"
          },
          {
            type: 14,
            spacing: 1,
            divider: true
          },
          {
            type: 10,
            content: "### <:tc_lock:1574106381378920590> **NEXT STEPS FOR EVERYONE** <:barrier:1574105464281628923>\n> <a:arrowf:1573382243827585114> **Step 1:** Click the **Join New Official Server** button below.\n> <a:arrowf:1573382243827585114> **Step 2:** Check out the new plans in <#1576498746286678067>.\n> <a:arrowf:1573382243827585114> **Step 3:** Need help or want to order? Create a ticket in <#1576498808685076601>.\n\n||@everyone||"
          },
          {
            type: 14,
            spacing: 1,
            divider: true
          },
          {
            type: 1,
            components: [
              {
                type: 2,
                style: 5,
                label: "Join New Official Server 🚀",
                emoji: {
                  id: "1574104444617097276",
                  name: "clouds_gif",
                  animated: true
                },
                url: NEW_SERVER_INVITE
              },
              {
                type: 2,
                style: 5,
                label: "Visit DreamNodes Cloud",
                emoji: {
                  id: "1574105318617518080",
                  name: "shield"
                },
                url: "https://www.dreamnodes.cloud"
              }
            ]
          },
          {
            type: 10,
            content: "-# <a:verified_blue:1574105164246159515> Dream Nodes Official Migration • Join: https://discord.gg/TDsB58e2tK"
          }
        ]
      }
    ]
  };

  console.log("--> Posting pure V2 container to announcement channel...");
  const res = await fetch(`https://discord.com/api/v10/channels/${ANNOUNCEMENT_CHANNEL_ID}/messages`, {
    method: "POST",
    headers,
    body: JSON.stringify(v2Payload)
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Failed to post announcement (${res.status}): ${err}`);
  }

  const msg = await res.json();
  console.log("✓ Perfect V2 Announcement posted successfully! Message ID:", msg.id);

  // General chat notice
  console.log("--> Posting clean notice in general chat...");
  const genPayload = {
    flags: 32768,
    components: [
      {
        type: 17,
        components: [
          {
            type: 10,
            content: "### <a:dn_anim_2:1574104149631701133> **DREAM NODES HAS MOVED TO A NEW SERVER!** <a:blue_flash_gn:1574104336735141938>\n> All operations, ticket support, and community discussions have officially moved to our new server.\n> Click the button below to join us!"
          },
          {
            type: 1,
            components: [
              {
                type: 2,
                style: 5,
                label: "Join New Official Server 🚀",
                emoji: {
                  id: "1574104444617097276",
                  name: "clouds_gif",
                  animated: true
                },
                url: NEW_SERVER_INVITE
              }
            ]
          }
        ]
      }
    ]
  };

  await fetch(`https://discord.com/api/v10/channels/${GENERAL_CHANNEL_ID}/messages`, {
    method: "POST",
    headers,
    body: JSON.stringify(genPayload)
  }).catch(() => null);

  console.log("✓ General chat notice posted!");
}

fix().catch(console.error);
