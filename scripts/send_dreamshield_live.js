require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { E, B } = require('../src/emojis');

const TOKEN = process.env.DISCORD_TOKEN;
const CHANNEL_ID = '1576498691504742410'; // #𖹭ᐟ・ᴀɴɴᴏᴜɴᴄᴇᴍᴇɴᴛꜱ in new server
const GUILD_ID = '1468974005238104066';
const TICKETS_CHANNEL_ID = '1576498808685076601';
const IMAGE_PATH = path.join(__dirname, '..', 'assets', 'magic_transit_proof.jpg');

async function sendDreamShieldLive() {
  const imgBuffer = fs.readFileSync(IMAGE_PATH);

  const payload = {
    flags: 32768, // IS_COMPONENTS_V2
    allowed_mentions: { parse: ['everyone'] },
    attachments: [{ id: 0, filename: 'magic_transit_proof.jpg' }],
    components: [
      {
        type: 17, // Borderless Container
        accent_color: null,
        components: [
          {
            type: 10,
            content:
              `# ${E.security} **DREAMSHIELD™ IS OFFICIALLY LIVE!** ${E.sparkles}\n` +
              `> ${E.rocket} **Cloudflare Magic Transit + Custom L7 Scrubbing** is now active and protecting **Dream Nodes** servers!`
          },
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          {
            type: 10,
            content:
              `> ${E.clouds} **Live Proof Attached:** Check the verified traceroute below showing traffic flowing through **Cloudflare Magic Transit** (\`162.158.141.x\`) straight to our protected server at **19ms**.\n` +
              `> ${E.lightning} **Ultra-Low Latency:** **19–24 ms** India routing with **3/3 replies** and **0% packet loss**.\n` +
              `> ${E.crown} **Enterprise-Grade:** Built on the exact same Magic Transit architecture trusted by **\`TCPShield\`** & **\`DonutShield\`**.\n` +
              `> ${E.tick5} **Ready to Activate?** Paid clients can open a **DDoS Prot Setup** ticket in <#${TICKETS_CHANNEL_ID}>!\n\n` +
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
                  url: 'attachment://magic_transit_proof.jpg'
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
                label: 'Open Ticket',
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
            content: `-# ${E.verifiedBlue} DreamShield™ by Dream Nodes • Verified Cloudflare Magic Transit`
          }
        ]
      }
    ]
  };

  const formData = new FormData();
  formData.append('files[0]', new File([imgBuffer], 'magic_transit_proof.jpg', { type: 'image/jpeg' }));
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

sendDreamShieldLive().catch(console.error);
