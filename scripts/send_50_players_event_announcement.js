require('dotenv').config();
const fs = require('fs');
const { E, B } = require('../src/emojis');

const TOKEN = process.env.DISCORD_TOKEN;
const CHANNEL_ID = '1576498691504742410'; // #𖹭ᐟ・ᴀɴɴᴏᴜɴᴄᴇᴍᴇɴᴛꜱ in new server
const GUILD_ID = '1468974005238104066';
const TICKETS_CHANNEL_ID = '1576498808685076601';
const IMAGE_PATH = 'C:/Users/suman/.gemini/antigravity/brain/665e6595-2842-48ae-8678-cd5b7e9e7121/.user_uploaded/media_1796745233886_c68a5031.jpg';

async function sendAnnouncement() {
  const imgBuffer = fs.readFileSync(IMAGE_PATH);

  const payload = {
    flags: 32768, // IS_COMPONENTS_V2
    allowed_mentions: { parse: ['everyone'] },
    attachments: [{ id: 0, filename: 'throne_event.jpg' }],
    components: [
      {
        type: 17, // Borderless Container
        accent_color: null,
        components: [
          {
            type: 10,
            content:
              `# ${E.crown} **50+ Players Event — Handled With 0 Lag!** ${E.sparkles}\n` +
              `> ${E.rocket} **ThroneMC** just hosted a massive **50-player event** on Dream Nodes — and it ran at a rock-solid **20 TPS with ZERO lag!**`
          },
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          {
            type: 10,
            content:
              `> ${E.minecraft} **Buttery Smooth Performance:** 50+ players online simultaneously with full green bars, instant chunk loading, and zero TPS drops.\n` +
              `> ${E.whiteHeart} **Thank You, Server Owners!** Huge thanks to **ThroneMC** (\`SampadCraft\` & team) for trusting Dream Nodes to power your community's biggest events!\n` +
              `> ${E.tick5} **Want This Performance?** Launch your own lag-free Minecraft server today — open a ticket in <#${TICKETS_CHANNEL_ID}>!\n\n` +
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
                  url: 'attachment://throne_event.jpg'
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
                label: 'Order Hosting',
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
            content: `-# ${E.verifiedBlue} Dream Nodes • Built for Lag-Free Events & High-Player Communities`
          }
        ]
      }
    ]
  };

  const formData = new FormData();
  formData.append('files[0]', new File([imgBuffer], 'throne_event.jpg', { type: 'image/jpeg' }));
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

sendAnnouncement().catch(console.error);
