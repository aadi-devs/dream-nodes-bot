require('dotenv').config();
const { E, B } = require('../src/emojis');

const TOKEN = process.env.DISCORD_TOKEN;
const CHANNEL_ID = '1576498691504742410'; // #𖹭ᐟ・ᴀɴɴᴏᴜɴᴄᴇᴍᴇɴᴛꜱ in new server
const GUILD_ID = '1468974005238104066';
const TICKETS_CHANNEL_ID = '1576498808685076601';

async function sendAnnouncement() {
  const payload = {
    flags: 32768, // IS_COMPONENTS_V2
    allowed_mentions: { parse: ['everyone'] },
    components: [
      {
        type: 17, // Borderless Container
        accent_color: null,
        components: [
          {
            type: 10,
            content:
              `# ${E.tick5} **Maintenance Complete — All Systems Online!** ${E.sparkles}\n\n` +
              `> ${E.rocket} Our scheduled maintenance window has finished successfully, and **every node is back online and running smoothly.**`
          },
          {
            type: 14,
            divider: true,
            spacing: 2
          },
          {
            type: 10,
            content:
              `### ${E.lightning} **Current Status**\n\n` +
              `> ${E.clouds} **All Nodes Online**\n` +
              `> All Minecraft servers, Cloud VPS, and proxies are fully operational.\n\n` +
              `> ${E.security} **100% Data Safe & Verified**\n` +
              `> All worlds, files, databases, and configurations are completely intact.\n\n` +
              `> ${E.whiteHeart} **Thank You for Your Patience**\n` +
              `> If your server hasn't auto-started or you notice any issue, open a ticket in <#${TICKETS_CHANNEL_ID}>.\n\n` +
              `||@everyone||`
          },
          {
            type: 14,
            divider: true,
            spacing: 2
          },
          {
            type: 1,
            components: [
              {
                type: 2,
                style: 5,
                label: 'Client Panel',
                url: 'https://panel.dreamnodes.cloud',
                emoji: B.world
              },
              {
                type: 2,
                style: 5,
                label: 'Support Ticket',
                url: `https://discord.com/channels/${GUILD_ID}/${TICKETS_CHANNEL_ID}`,
                emoji: B.ticket
              }
            ]
          },
          {
            type: 10,
            content: `-# ${E.verifiedBlue} Dream Nodes • Infrastructure Operations`
          }
        ]
      }
    ]
  };

  const res = await fetch(`https://discord.com/api/v10/channels/${CHANNEL_ID}/messages`, {
    method: 'POST',
    headers: {
      Authorization: `Bot ${TOKEN}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  const data = await res.json();
  if (res.ok) {
    console.log('SUCCESS! Message ID:', data.id);
  } else {
    console.error('FAILED:', res.status, data);
  }
}

sendAnnouncement().catch(console.error);
