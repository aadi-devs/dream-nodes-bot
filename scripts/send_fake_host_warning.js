require('dotenv').config();
const { E, B } = require('../src/emojis');

const TOKEN = process.env.DISCORD_TOKEN;
const CHANNEL_ID = '1576498691504742410'; // #𖹭ᐟ・ᴀɴɴᴏᴜɴᴄᴇᴍᴇɴᴛꜱ in new server
const GUILD_ID = '1468974005238104066';
const TICKETS_CHANNEL_ID = '1576498808685076601';

async function sendWarning() {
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
              `# ${E.siren} **OFFICIAL WARNING • IMPOSTOR HOST ALERT** ${E.alert}\n` +
              `> ${E.security} A low-effort copycat server is impersonating **Dream Nodes** — do **NOT** fall for their bait.`
          },
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          {
            type: 10,
            content:
              `> ${E.fireRed} **The Impostor:** \`https://discord.gg/bh8Vw2Mcf\`\n` +
              `> ${E.arrowBlue} **Zero Originality, Zero Competence:** When a "hosting provider" has to steal another brand's identity just to get clicks, it tells you everything about their technical capability. Their infrastructure is held together by duct tape, oversold hardware, and empty promises — and they're actively tarnishing their own name with subpar, unreliable service.\n` +
              `> ${E.crown} **There Is Only One Dream Nodes:** We operate exclusively through **\`dreamnodes.cloud\`**, **\`panel.dreamnodes.cloud\`**, and this official Discord server.\n` +
              `> ${E.siren} **Take Action:** Please **report their server and accounts** to Discord Trust & Safety for impersonation so no one gets scammed.\n\n` +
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
                label: 'Official Website',
                url: 'https://dreamnodes.cloud',
                emoji: B.world
              },
              {
                type: 2,
                style: 5,
                label: 'Report / Support Ticket',
                url: `https://discord.com/channels/${GUILD_ID}/${TICKETS_CHANNEL_ID}`,
                emoji: B.ticket
              }
            ]
          },
          {
            type: 10,
            content: `-# ${E.verifiedBlue} Dream Nodes • Official Brand Protection & Security Notice`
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

sendWarning().catch(console.error);
