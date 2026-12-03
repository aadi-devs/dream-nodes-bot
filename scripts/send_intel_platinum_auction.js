require('dotenv').config();
const { E, B } = require('../src/emojis');

const TOKEN = process.env.DISCORD_TOKEN;
const CHANNEL_ID = '1576498742381776958'; // #♘・ᴀᴜᴄᴛɪᴏɴꜱ in new server
const GUILD_ID = '1468974005238104066';
const TICKETS_CHANNEL_ID = '1576498808685076601';

async function sendAuctionOffer() {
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
              `# ${E.lightning} **Intel Platinum VPS Offer • Dream Nodes** ${E.sparkles}\n` +
              `> ${E.india} **Intel Xeon Platinum 8269-CY** • High Performance VPS (Delhi, India)`
          },
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          {
            type: 10,
            content:
              `### ${E.vps} **24GB VPS Plan**\n` +
              `> ${E.arrowBlue} **Processor:** Intel Xeon Platinum 8269-CY\n` +
              `> ${E.arrowBlue} **Memory:** 24GB Dedicated RAM\n` +
              `> ${E.arrowBlue} **CPU:** 6 Dedicated Cores\n` +
              `> ${E.arrowBlue} **Storage:** 200GB NVMe SSD\n` +
              `> ${E.location} **Location:** Delhi, India ${E.india}\n` +
              `> ${E.money} **Offer Price:** **₹849/month**`
          },
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          {
            type: 10,
            content:
              `### ${E.vps} **48GB VPS Plan**\n` +
              `> ${E.arrowBlue} **Processor:** Intel Xeon Platinum 8269-CY\n` +
              `> ${E.arrowBlue} **Memory:** 48GB Dedicated RAM\n` +
              `> ${E.arrowBlue} **CPU:** 10 Dedicated Cores\n` +
              `> ${E.arrowBlue} **Storage:** 350GB NVMe SSD\n` +
              `> ${E.location} **Location:** Delhi, India ${E.india}\n` +
              `> ${E.money} **Offer Price:** **₹1,549/month**`
          },
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          {
            type: 10,
            content:
              `### ${E.tick5} **Included Features**\n` +
              `> ${E.tick5} DDoS Protection • Dedicated IPv4\n` +
              `> ${E.tick5} Root Access • Control Panel\n` +
              `> ${E.tick5} Instant Deployment • 24/7 Support\n` +
              `> ${E.tick5} Guaranteed Uptime & Performance\n` +
              `> ${E.diamond} **PRICES SAME AT RENEWAL** • **EMI OPTIONS AVAILABLE**\n\n` +
              `${E.ticket} **Open a Ticket to Purchase in <#${TICKETS_CHANNEL_ID}>!** ||@everyone||`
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
                label: 'Open Ticket to Purchase',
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
            content: `-# ${E.verifiedBlue} Dream Nodes • High-Performance Cloud VPS`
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

sendAuctionOffer().catch(console.error);
