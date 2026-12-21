require('dotenv').config();
const { E, B } = require('../src/emojis');

const TOKEN = process.env.DISCORD_TOKEN;
const CHANNEL_ID = '1576498691504742410'; // #𖹭ᐟ・ᴀɴɴᴏᴜɴᴄᴇᴍᴇɴᴛꜱ in new server
const GUILD_ID = '1468974005238104066';
const TICKETS_CHANNEL_ID = '1576498808685076601';
const TEMP_USER_ID = '1513557055804407829';

async function sendAnnouncement() {
  const payload = {
    flags: 32768, // IS_COMPONENTS_V2
    allowed_mentions: { parse: ['everyone', 'users'] },
    components: [
      {
        type: 17, // Borderless Container
        accent_color: null,
        components: [
          {
            type: 10,
            content:
              `# ${E.announce} **Founder Account Notice — Victus** ${E.sparkles}\n` +
              `> ${E.security} **Victus's** main Discord account has been temporarily locked out.`
          },
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          {
            type: 10,
            content:
              `> ${E.crown} **Temporary Account:** <@${TEMP_USER_ID}> (ID: \`${TEMP_USER_ID}\`)\n` +
              `> ${E.arrowBlue} **How To Reach Him:** Please DM or ping <@${TEMP_USER_ID}> for any urgent matters until his main account is restored.\n` +
              `> ${E.ticket} **Support:** For server or billing help, you can also open a ticket in <#${TICKETS_CHANNEL_ID}>.\n\n` +
              `||@everyone||`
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
            content: `-# ${E.verifiedBlue} Dream Nodes • Official Staff Notice`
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

sendAnnouncement().catch(console.error);
