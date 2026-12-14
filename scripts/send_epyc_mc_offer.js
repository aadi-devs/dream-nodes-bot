require('dotenv').config();
const { E, B } = require('../src/emojis');

const TOKEN = process.env.DISCORD_TOKEN;
const CHANNEL_ID = '1576498719577079928'; // #♘・ᴏꜰꜰᴇʀꜱ in new server
const GUILD_ID = '1468974005238104066';
const TICKETS_CHANNEL_ID = '1576498808685076601';
const MSG_ID = '1582048415502704641';

async function sendOffer() {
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
              `# ${E.fireRed} **AMD EPYC™ Minecraft Hosting Offer** ${E.sparkles}\n` +
              `> ${E.minecraft} Limited-time **AMD EPYC** high-performance Minecraft plans at unbeatable prices!`
          },
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          {
            type: 10,
            content:
              `### ${E.lightning} **8 GB AMD EPYC Plan**\n` +
              `> ${E.arrowBlue} **RAM:** 8 GB DDR4/DDR5 ECC • **CPU:** 4 High-Freq vCPU\n` +
              `> ${E.arrowBlue} **Storage:** 40 GB Gen4 NVMe • **Location:** India ${E.india}\n` +
              `> ${E.money} **Offer Price:** **₹449/month**`
          },
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          {
            type: 10,
            content:
              `### ${E.lightning} **16 GB AMD EPYC Plan**\n` +
              `> ${E.arrowBlue} **RAM:** 16 GB DDR4/DDR5 ECC • **CPU:** 6 High-Freq vCPU\n` +
              `> ${E.arrowBlue} **Storage:** 80 GB Gen4 NVMe • **Location:** India ${E.india}\n` +
              `> ${E.money} **Offer Price:** **₹749/month**`
          },
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          {
            type: 10,
            content:
              `### ${E.lightning} **32 GB AMD EPYC Plan**\n` +
              `> ${E.arrowBlue} **RAM:** 32 GB DDR4/DDR5 ECC • **CPU:** 8 High-Freq vCPU\n` +
              `> ${E.arrowBlue} **Storage:** 150 GB Gen4 NVMe • **Location:** India ${E.india}\n` +
              `> ${E.money} **Offer Price:** **₹1,199/month**`
          },
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          {
            type: 10,
            content:
              `${E.tick5} **Dream Shield™ DDoS Protection** • **20 TPS Guarantee** • **Instant Setup**\n` +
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
            content: `-# ${E.verifiedBlue} Dream Nodes • Enterprise AMD EPYC™ Minecraft Hosting`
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

sendOffer().catch(console.error);
