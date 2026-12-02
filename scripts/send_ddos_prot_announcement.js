require('dotenv').config();
const { E, B } = require('../src/emojis');

const TOKEN = process.env.DISCORD_TOKEN;
const CHANNEL_ID = '1576498691504742410'; // #𖹭ᐟ・ᴀɴɴᴏᴜɴᴄᴇᴍᴇɴᴛꜱ in new server
const GUILD_ID = '1468974005238104066';
const TICKETS_CHANNEL_ID = '1576498808685076601'; // #⊘・ᴄʀᴇᴀᴛᴇ-ᴛɪᴄᴋᴇᴛ
const CLIENT_ROLE_ID = '1576498215195250779'; // Paid Client role

async function sendAnnouncement() {
  const payload = {
    flags: 32768, // IS_COMPONENTS_V2
    allowed_mentions: {
      parse: ['roles']
    },
    components: [
      {
        type: 10,
        content: `<@&${CLIENT_ROLE_ID}>`
      },
      {
        type: 17, // Borderless Container
        accent_color: null,
        components: [
          {
            type: 10,
            content:
              `# ${E.security} **DDoS Protection Activation** ${E.sparkles}\n` +
              `> ${E.announce} Paid clients looking to activate their **DDoS Protection** can now request their full setup guide.`
          },
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          {
            type: 10,
            content:
              `> ${E.arrowBlue} **Who Is This For:** All active **Paid Clients** with an active server or VPS.\n` +
              `> ${E.arrowBlue} **How To Activate:** Open a support ticket in <#${TICKETS_CHANNEL_ID}>.\n` +
              `> ${E.arrowBlue} **What You Get:** Our team will provide your complete, step-by-step **DDoS Protection setup guide** and assist with activation.`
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
                label: 'Create Ticket',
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
            content: `-# ${E.verifiedBlue} Dream Nodes • Enterprise DDoS Mitigation`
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
    console.error('FAILED with status:', res.status, data);
  }
}

sendAnnouncement().catch(console.error);
