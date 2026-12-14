require('dotenv').config();
const { E, B } = require('../src/emojis');

const TOKEN = process.env.DISCORD_TOKEN;
const CHANNEL_ID = '1576498691504742410'; // #𖹭ᐟ・ᴀɴɴᴏᴜɴᴄᴇᴍᴇɴᴛꜱ in new server
const GUILD_ID = '1468974005238104066';
const TICKETS_CHANNEL_ID = '1576498808685076601';
const MSG_ID = '1582070294837723178';

async function updateWarning() {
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
              `> ${E.stopSign} A low-effort copycat server is impersonating **Dream Nodes** — do **NOT** fall for their bait.`
          },
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          {
            type: 10,
            content:
              `### ${E.fireRed} **The Impostor Server & Owner**\n` +
              `> ${E.staff} **Owner:** **\`!Block@forge\`** (\`qevritho\`)\n` +
              `> ${E.arrowRight} **Fake Invite:** https://discord.gg/bh8Vw2Mcf\n\n` +
              `### ${E.lightning} **Zero Originality, Zero Competence**\n` +
              `> ${E.arrowBlue} When a "hosting provider" run by **\`!Block@forge\`** (\`qevritho\`) has to steal another brand's identity just to get clicks, it tells you everything about their technical capability.\n` +
              `> ${E.arrowBlue} Their infrastructure is held together by duct tape, oversold hardware, and empty promises — and they're actively tarnishing their own name with subpar, unreliable service.`
          },
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          {
            type: 10,
            content:
              `### ${E.crown} **There Is Only One Dream Nodes**\n` +
              `> ${E.tick5} **Official Website:** https://dreamnodes.cloud\n` +
              `> ${E.tick5} **Official Panel:** https://panel.dreamnodes.cloud\n\n` +
              `### ${E.security} **Take Action**\n` +
              `> ${E.siren} Please **report their server and accounts** to **Discord Trust & Safety** for impersonation so no one gets scammed.\n\n` +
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
    console.log('SUCCESS! Patched Message ID:', data.id);
  } else {
    console.error('FAILED:', res.status, data);
  }
}

updateWarning().catch(console.error);
