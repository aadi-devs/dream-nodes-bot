require('dotenv').config();
const { E, B } = require('../src/emojis');

const TOKEN = process.env.DISCORD_TOKEN;
const CHANNEL_ID = '1576498719577079928'; // #♘・ᴏꜰꜰᴇʀꜱ in new server
const GUILD_ID = '1468974005238104066';
const TICKETS_CHANNEL_ID = '1576498808685076601';

async function sendTurinOffer() {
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
              `# <:offer:1574106099802706050> **AMD TURIN™ (ZEN 5) LAUNCH OFFER** ${E.sparkles}\n\n` +
              `> ${E.location} **Dream Nodes Extreme Minecraft Offer** ${E.india}\n` +
              `> ${E.arrowBlue} ${E.lightning} **More Powerful Than Ryzen • Next-Gen Zen 5 Performance**\n\n` +
              `━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n` +
              `${E.crownRed} **TURIN OFFER PLAN - 1**\n` +
              `> <:ateex_processor:1574105420988158074> **Processor:** AMD EPYC™ Turin (Zen 5)\n` +
              `> <:ram:1574106246213144767> **Memory:** 8GB DDR5 Dedicated RAM\n` +
              `> <:cpu:1574105618418114823> **CPU Power:** 4 Dedicated vCPU\n` +
              `> <:disk:1574105696948195479> **Storage:** 80GB Gen4 NVMe SSD\n` +
              `> ${E.location} **Location:** India ${E.india}\n\n` +
              `${E.cash} ~~Regular Price: ₹1,040 / month~~\n` +
              `${E.cash} **Offer Price: ₹899 / month** *(Same Price at Renewal)*\n\n` +
              `━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n` +
              `${E.crownRed} **TURIN OFFER PLAN - 2**\n` +
              `> <:ateex_processor:1574105420988158074> **Processor:** AMD EPYC™ Turin (Zen 5)\n` +
              `> <:ram:1574106246213144767> **Memory:** 16GB DDR5 Dedicated RAM\n` +
              `> <:cpu:1574105618418114823> **CPU Power:** 6 Dedicated vCPU\n` +
              `> <:disk:1574105696948195479> **Storage:** 160GB Gen4 NVMe SSD\n` +
              `> ${E.location} **Location:** India ${E.india}\n\n` +
              `${E.cash} ~~Regular Price: ₹2,080 / month~~\n` +
              `${E.cash} **Offer Price: ₹1,699 / month** *(Same Price at Renewal)*\n\n` +
              `━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n` +
              `${E.tick5} **More Powerful Than Ryzen — Built for Heavy SMPs & Modpacks**\n` +
              `${E.tick5} **DreamShield™ Enterprise DDoS Protection Included**\n` +
              `${E.tick5} **Full Pterodactyl Control Panel Access**\n` +
              `${E.tick5} **Instant Deployment • 24/7 Dedicated Support**\n\n` +
              `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
              `${E.fireBlue} **Perfect for High-Player Survival, Lifesteal, Modded Networks & Events!**\n` +
              `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n` +
              `${E.ticket} **Open a Ticket to Purchase** ||@everyone||\n` +
              `https://discord.com/channels/${GUILD_ID}/${TICKETS_CHANNEL_ID}`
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
            content: `-# ${E.verifiedBlue} Dream Nodes • AMD Turin™ (Zen 5) Limited Launch Offer`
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

sendTurinOffer().catch(console.error);
