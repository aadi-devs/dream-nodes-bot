require('dotenv').config();
const fs = require('fs');
const { E, B } = require('../src/emojis');

const TOKEN = process.env.DISCORD_TOKEN;
const CHANNEL_ID = '1576498691504742410'; // #𖹭ᐟ・ᴀɴɴᴏᴜɴᴄᴇᴍᴇɴᴛꜱ in new server
const GUILD_ID = '1468974005238104066';
const TICKETS_CHANNEL_ID = '1576498808685076601';
const MSG_ID = '1582511352684093551';
const IMAGE_PATH = 'C:/Users/suman/.gemini/antigravity/brain/665e6595-2842-48ae-8678-cd5b7e9e7121/.user_uploaded/media_1797370481956_93fb82ea.png';

async function updateDreamShieldHype() {
  const imgBuffer = fs.readFileSync(IMAGE_PATH);

  const payload = {
    flags: 32768, // IS_COMPONENTS_V2
    allowed_mentions: { parse: ['everyone'] },
    attachments: [{ id: 0, filename: 'dreamshield_architecture.png' }],
    components: [
      {
        type: 17, // Borderless Container
        accent_color: null,
        components: [
          {
            type: 10,
            content:
              `# ${E.security} **INTRODUCING DREAMSHIELD™** ${E.sparkles}\n` +
              `### ${E.india} **India's #1 Custom DDoS Protection Infrastructure**\n\n` +
              `> ${E.crown} **Never Seen in India Before.** Built from the ground up with **Cloudflare Magic Transit** & **Custom Layer 7 Scrubbing** — the **exact same enterprise architecture trusted by \`TCPShield\` & \`DonutShield\`.**`
          },
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          {
            type: 10,
            content:
              `### ${E.lightning} **Not Random Claims. Real Enterprise Architecture.**\n\n` +
              `> ${E.clouds} **Cloudflare Magic Transit Backbone**\n` +
              `> Multi-terabit volumetric absorption at the global & Indian ISP edge before malicious packets ever touch our nodes.\n\n` +
              `> ${E.security} **Custom L7 Deep Packet Scrubbing**\n` +
              `> Purpose-built Minecraft & game-protocol filters that drop malformed handshakes, bot join swarms, and UDP/TCP floods in microseconds.\n\n` +
              `> ${E.rocket} **Ultra-Low Latency Indian Routing**\n` +
              `> Multi-POP **Mumbai** & **Singapore** scrubbing mesh with **Real Player IP Passthrough** and zero-drop backhaul tunnels.\n\n` +
              `> ${E.crown} **TCPShield & DonutShield Grade**\n` +
              `> Enterprise anycast, geo-weighted failover, and 24/7 autonomous telemetry — now native to **Dream Nodes**.`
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
                  url: 'attachment://dreamshield_architecture.png'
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
            type: 10,
            content:
              `${E.tick5} **Zero-Lag Mitigation** • **Real Player IP Passthrough** • **99.9% Multi-Path Uptime**\n\n` +
              `${E.ticket} **Ready to experience unbeatable protection?** Open a ticket in <#${TICKETS_CHANNEL_ID}>! ||@everyone||`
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
                label: 'Get Protected Now',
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
            content: `-# ${E.verifiedBlue} DreamShield™ by Dream Nodes • Enterprise DDoS Mitigation Architecture`
          }
        ]
      }
    ]
  };

  const formData = new FormData();
  formData.append('files[0]', new File([imgBuffer], 'dreamshield_architecture.png', { type: 'image/png' }));
  formData.append('payload_json', JSON.stringify(payload));

  const res = await fetch(`https://discord.com/api/v10/channels/${CHANNEL_ID}/messages/${MSG_ID}`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bot ${TOKEN}`
    },
    body: formData
  });

  const data = await res.json();
  if (res.ok) {
    console.log('SUCCESS! Patched Message ID:', data.id);
  } else {
    console.error('FAILED:', res.status, data);
  }
}

updateDreamShieldHype().catch(console.error);
