require('dotenv').config();
const fs = require('fs');
const { E, B } = require('../src/emojis');

const TOKEN = process.env.DISCORD_TOKEN;
const CHANNEL_ID = '1576498694969106465'; // #𖹭ᐟ・ᴜᴘᴅᴀᴛᴇꜱ in new server
const GUILD_ID = '1468974005238104066';
const TICKETS_CHANNEL_ID = '1576498808685076601';
const IMAGE_PATH = 'C:/Users/suman/.gemini/antigravity/brain/665e6595-2842-48ae-8678-cd5b7e9e7121/.user_uploaded/media_1796626584560_526d1e4d.jpg';

async function sendPingUpdate() {
  const imgBuffer = fs.readFileSync(IMAGE_PATH);

  const payload = {
    flags: 32768, // IS_COMPONENTS_V2
    allowed_mentions: { parse: ['everyone'] },
    attachments: [{ id: 0, filename: 'ping_update.jpg' }],
    components: [
      {
        type: 17, // Borderless Container
        accent_color: null,
        components: [
          {
            type: 10,
            content:
              `# ${E.ping} **Network Latency Update (~90ms Ping)** ${E.alert}\n` +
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
              `> ${E.arrowBlue} **Cause:** This is an **upstream provider routing issue** at the DDoS-protection edge — our servers and nodes are running normally.\n` +
              `> ${E.arrowBlue} **Status:** The provider's upstream network team is actively working to move traffic back to the normal low-latency path.\n` +
              `> ${E.arrowBlue} **Need Help?** If you notice any packet drops, please open a ticket in <#${TICKETS_CHANNEL_ID}> with the time in IST.\n\n` +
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

  const formData = new FormData();
  formData.append('files[0]', new File([imgBuffer], 'ping_update.jpg', { type: 'image/jpeg' }));
  formData.append('payload_json', JSON.stringify(payload));

  const res = await fetch(`https://discord.com/api/v10/channels/${CHANNEL_ID}/messages`, {
    method: 'POST',
    headers: {
      Authorization: `Bot ${TOKEN}`
    },
    body: formData
  });

  const data = await res.json();
  if (res.ok) {
    console.log('SUCCESS! Message ID:', data.id);
  } else {
    console.error('FAILED:', res.status, data);
  }
}

sendPingUpdate().catch(console.error);
