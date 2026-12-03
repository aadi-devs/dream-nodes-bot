require('dotenv').config();
const { E, B } = require('../src/emojis');

const TOKEN = process.env.DISCORD_TOKEN;
const CHANNEL_ID = '1576498699306147992'; // #𖹭ᐟ・ᴄʜᴀɴɢᴇʟᴏɢꜱ in new server
const GUILD_ID = '1468974005238104066';
const TICKETS_CHANNEL_ID = '1576498808685076601';
const CLIENT_ROLE_ID = '1576498215195250779';

async function sendChangelog() {
  const payload = {
    flags: 32768, // IS_COMPONENTS_V2
    allowed_mentions: { parse: ['roles'] },
    components: [
      {
        type: 17, // Borderless Container
        accent_color: null,
        components: [
          {
            type: 10,
            content:
              `# ${E.updates} **DREAM NODES ┃ SYSTEM CHANGELOG** ${E.sparkles}\n\n` +
              `> ${E.announce} **Control Panel & Telemetry • Release v1.5.0**\n` +
              `> ${E.lightning} **DreamNodes Monitor Added** — Real-time server diagnostics, plugin profiling & Discord webhook alerts.`
          },
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          {
            type: 10,
            content:
              `### ${E.stats} **What's New in DreamNodes Monitor** ${E.rocket}\n` +
              `> ${E.arrowBlue} **Crash Detection & Reports:** Directly view server crashes and stacktraces right inside your control panel.\n` +
              `> ${E.arrowBlue} **TPS Spike Tracking:** Monitor real-time TPS drops and performance spikes to catch lag before it impacts players.\n` +
              `> ${E.arrowBlue} **Per-Plugin Monitoring:** Inspect resource usage per plugin to pinpoint heavy or misbehaving plugins.\n` +
              `> ${E.arrowBlue} **Discord Webhook Alerts:** Connect your own Discord webhook to receive instant alerts for crashes and TPS drops.`
          },
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          {
            type: 10,
            content:
              `${E.tick5} Live in Panel Now • Zero Extra Setup Required\n` +
              `${E.chat} **Need help configuring webhooks?** Open a ticket in <#${TICKETS_CHANNEL_ID}> ||<@&${CLIENT_ROLE_ID}>||`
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
                label: 'Open Panel',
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
          {
            type: 10,
            content: `-# ${E.verifiedBlue} Dream Nodes • High-Performance Game & Cloud Hosting`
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

sendChangelog().catch(console.error);
