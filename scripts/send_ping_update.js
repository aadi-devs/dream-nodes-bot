require('dotenv').config();
const fs = require('fs');
const { E, B } = require('../src/emojis');

const TOKEN = process.env.DISCORD_TOKEN;
const CHANNEL_ID = '1576498694969106465'; // #𖹭ᐟ・ᴜᴘᴅᴀᴛᴇꜱ in new server
const GUILD_ID = '1468974005238104066';
const TICKETS_CHANNEL_ID = '1576498808685076601';
const IMAGE_PATH = 'C:/Users/suman/.gemini/antigravity/brain/665e6595-2842-48ae-8678-cd5b7e9e7121/.user_uploaded/media_1796626584560_526d1e4d.jpg';

const MSG_ID = '1579391320403746947';

async function sendPingUpdate() {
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
              `# ${E.siren} **Network Latency Update (~90ms Ping)** ${E.sparkles}\n` +
              `> ${E.announce} We sincerely apologize for the higher **~80–90ms ping** instead of our usual **20ms**.`
          },
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          {
            type: 10,
            content:
              `> ${E.clouds} **Cause:** This is an **upstream provider routing issue** at the DDoS-protection edge — our servers and nodes are running normally.\n` +
              `> ${E.gearsLoading} **Status:** The provider's upstream network team is actively working to move traffic back to the normal low-latency path.\n` +
              `> ${E.timer} **Need Help?** If you notice any packet drops, please open a ticket in <#${TICKETS_CHANNEL_ID}> with the time in IST.\n\n` +
              `||@everyone||`
          },
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          {
            type: 12, // MediaGallery
            items: [
              {
                media: {
                  url: 'attachment://ping_update.jpg'
                }
              }
            ]
          },
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          {
            type: 1,
            components: [
              {
                type: 2,
                style: 5,
                label: 'Support Ticket',
                url: `https://discord.com/channels/${GUILD_ID}/${TICKETS_CHANNEL_ID}`,
                emoji: B.ticket
              },
              {
                type: 2,
                style: 5,
                label: 'Client Panel',
                url: 'https://panel.dreamnodes.cloud',
                emoji: B.world
              }
            ]
          },
          {
            type: 10,
            content: `-# ${E.verifiedBlue} Dream Nodes • Network Operations`
          }
        ]
      }
    ]
  };

  const res = await fetch(`https://discord.com/api/v10/channels/${CHANNEL_ID}/messages/${MSG_ID}`, {
    method: 'PATCH',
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

sendPingUpdate().catch(console.error);
