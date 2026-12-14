require('dotenv').config();
const { E, B } = require('../src/emojis');

const TOKEN = process.env.DISCORD_TOKEN;
const CHANNEL_ID = '1576498719577079928'; // #♘・ᴏꜰꜰᴇʀꜱ in new server
const GUILD_ID = '1468974005238104066';
const TICKETS_CHANNEL_ID = '1576498808685076601';

async function sendProxyOffer() {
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
              `# ${E.crown} **Special Proxy Offer • Advance Node** ${E.sparkles}\n` +
              `> ${E.lightning} Built for Velocity, BungeeCord & high-traffic Minecraft proxies!`
          },
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          {
            type: 10,
            content:
              `### ${E.minecraft} **4 GB RAM Advance Node**\n` +
              `> ${E.arrowBlue} **Memory:** 4 GB High-Speed RAM\n` +
              `> ${E.arrowBlue} **Tier:** Advance Node (High-Frequency Cores + Gen4 NVMe)\n` +
              `> ${E.money} **Offer Price:** **₹400/month**`
          },
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          {
            type: 10,
            content:
              `### ${E.gift} **What Makes This Special? (Worth ₹350 FREE!)**\n` +
              `> ${E.security} **FREE Default DDoS Protection** — Included at ₹0 extra cost\n` +
              `> ${E.tick5} **FREE Dedicated IPv4** — Worth **₹350 INR**, included completely free!\n\n` +
              `${E.ticket} **Open a ticket in <#${TICKETS_CHANNEL_ID}> to claim this offer!** ||@everyone||`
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
                label: 'Order Now (Ticket)',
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
            content: `-# ${E.verifiedBlue} Dream Nodes • Advance Node Proxy Hosting`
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

sendProxyOffer().catch(console.error);
