require('dotenv').config();
const { E, B } = require('../src/emojis');

const TOKEN = process.env.DISCORD_TOKEN;
const CHANNEL_ID = '1576498694969106465'; // #𖹭ᐟ・ᴜᴘᴅᴀᴛᴇꜱ
const MSG_ID = '1576979113175154923';
const GUILD_ID = '1468974005238104066';
const TICKETS_CHANNEL_ID = '1576498808685076601';

async function updateToSleek() {
  const payload = {
    flags: 32768, // IS_COMPONENTS_V2
    allowed_mentions: { parse: ['everyone', 'roles'] },
    components: [
      {
        type: 10,
        content: '@everyone'
      },
      {
        type: 17, // Borderless Container
        accent_color: null,
        components: [
          // Header
          {
            type: 10,
            content:
              `# ${E.gearsLoading} **VPS Infrastructure Maintenance** ${E.sparkles}\n` +
              `> ${E.announce} All Cloud VPS nodes are undergoing a quick rolling restart for performance optimization.`
          },
          // Divider
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          // Sleek Bullet Points
          {
            type: 10,
            content:
              `> ${E.arrowBlue} **Reason:** Memory buffer cache clearing & NVMe scheduler tuning for peak speeds.\n` +
              `> ${E.arrowBlue} **Impact:** Brief **~2–3 minute** rolling reboot per instance. Servers boot back up automatically.\n` +
              `> ${E.arrowBlue} **Data Safety:** **100% Safe** — zero data loss. All files, containers, and configs are intact.\n` +
              `> ${E.arrowBlue} **Assistance:** If your instance does not resume within 10 mins, open a ticket in <#${TICKETS_CHANNEL_ID}>.`
          },
          // Divider
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          // Action Buttons
          {
            type: 1,
            components: [
              {
                type: 2,
                style: 5,
                label: 'Client Panel',
                url: 'https://panel.dreamnodes.cloud',
                emoji: B.world
              },
              {
                type: 2,
                style: 5,
                label: 'Support Ticket',
                url: `https://discord.com/channels/${GUILD_ID}/${TICKETS_CHANNEL_ID}`,
                emoji: B.ticket
              }
            ]
          },
          // Footer
          {
            type: 10,
            content: `-# ${E.verifiedBlue} Dream Nodes • VPS Infrastructure Operations`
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
    console.log('SUCCESS! Patched message to sleek small version:', data.id);
  } else {
    console.error('PATCH failed:', data);
  }
}

updateToSleek().catch(console.error);
