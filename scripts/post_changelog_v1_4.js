const fs = require('fs');
const path = require('path');
require('dotenv').config();
const { E } = require('../src/emojis');

const bannerPath = path.join(__dirname, '..', 'assets', 'changelog_banner.jpg');

// Target channel: new server's # 𖹭ᐟ・ᴄʜᴀɴɢᴇʟᴏɢꜱ
const NEW_CHANGELOG_CHANNEL = '1576498699306147992';
const OLD_CHANGELOG_CHANNEL = '1573281468145336441';

const clientRoleIdNew = '1576498215195250779'; // ⋆｡°✩ ƈʅιҽɳƚ ✩°｡⋆ (New server)

async function postChangelog(channelId, isNewServer = true) {
  const token = process.env.DISCORD_TOKEN;
  if (!token) throw new Error('Missing DISCORD_TOKEN');

  const bannerBuf = fs.readFileSync(bannerPath);

  const headerText =
`# ${E.updates} **DREAM NODES ┃ SYSTEM CHANGELOG** ${E.sparkles}\n\n` +
`> ${E.announce} **Control Panel & Management System • Release v1.4.0**\n` +
`> ${E.lightning} Custom Dream Nodes Theme & Advanced Real-Time Player Manager.`;

  const themeHighlight =
`### ${E.settings} **HIGHLIGHT 1: Custom Dream Nodes Theme Added** ${E.sparkles}\n` +
`> ${E.diamond} **Our control panel has been upgraded with a brand-new, bespoke Dream Nodes Theme!**\n` +
`> \n` +
`> ${E.arrowBlue} **Custom Branded Aesthetic:** Tailored glassmorphic UI, glowing Dream Nodes purple/cyan accents, and optimized dark-mode contrast built specifically for our platform.\n` +
`> ${E.arrowBlue} **Faster & Sleeker Navigation:** Redesigned responsive navigation bar, quick-action server shortcuts, and instant telemetry cards for CPU, RAM, and disk utilization.\n` +
`> ${E.arrowBlue} **Mobile Optimized:** Experience full server control seamlessly from mobile devices and tablets with zero layout distortion.`;

  const playerManagerHighlight =
`### ${E.minecraft} **HIGHLIGHT 2: Advanced Player Manager Added** ${E.shield}\n` +
`> ${E.diamond} **Take total control of your gaming community with our new in-panel Player Manager!**\n` +
`> \n` +
`> ${E.arrowBlue} **Live Player Telemetry:** View connected players in real-time, player avatars, health/hunger status, ping, and active session duration directly in the panel.\n` +
`> ${E.arrowBlue} **One-Click Moderation Actions:** Kick, Ban, Unban, Whitelist, and OP / De-OP players instantly with dedicated GUI buttons—no manual console typing required.\n` +
`> ${E.arrowBlue} **Player Inventory & Details Inspector:** Inspect inventories, coordinates, and player UUID/IP history with one click for rapid moderation and exploit detection.`;

  const ticketChannelMention = isNewServer ? '<#1576498808685076601>' : '<#1573281601775870043>';
  const clientRoleMention = isNewServer ? `<@&${clientRoleIdNew}>` : '<@&1573412778620747886>';
  const ticketUrl = isNewServer 
    ? 'https://discord.com/channels/1468974005238104066/1576498808685076601'
    : 'https://discord.com/channels/1573272872737181696/1573281601775870043';

  const closingText =
`${E.tick5} Enterprise DDoS Defense • High-Frequency AMD Ryzen & Intel Xeon Cores\n` +
`${E.tick5} Gen4 NVMe Arrays • 24/7 Dedicated Client Care Desk • 99.9% Uptime SLA\n\n` +
`${E.chat} **Questions or feedback on the new update?** Open a ticket in ${ticketChannelMention} ||${clientRoleMention}||`;

  const payload = {
    flags: 32768, // IS_COMPONENTS_V2
    content: '',
    embeds: [],
    attachments: [{ id: 0, filename: 'changelog_banner.jpg' }],
    components: [
      {
        type: 17, // Borderless Container
        accent_color: null,
        components: [
          // 1. Header
          {
            type: 10,
            content: headerText
          },
          // 2. Divider
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          // 3. Media Gallery (Banner)
          {
            type: 12,
            items: [
              {
                media: {
                  url: 'attachment://changelog_banner.jpg'
                }
              }
            ]
          },
          // 4. Divider
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          // 5. Highlight 1: Theme
          {
            type: 10,
            content: themeHighlight
          },
          // 6. Divider
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          // 7. Highlight 2: Player Manager
          {
            type: 10,
            content: playerManagerHighlight
          },
          // 8. Divider
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          // 9. Closing summary & role ping
          {
            type: 10,
            content: closingText
          },
          // 10. Divider
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          // 11. Action Row Link Buttons
          {
            type: 1,
            components: [
              {
                type: 2,
                style: 5,
                label: 'Client Panel',
                url: 'https://panel.dreamnodes.cloud',
                emoji: { name: '🌐' }
              },
              {
                type: 2,
                style: 5,
                label: 'Open a Ticket',
                url: ticketUrl,
                emoji: { name: '🎫' }
              },
              {
                type: 2,
                style: 5,
                label: 'Official Website',
                url: 'https://dreamnodes.cloud',
                emoji: { name: '🚀' }
              }
            ]
          },
          // 12. Footer
          {
            type: 10,
            content: `-# ${E.verifiedBlue} Dream Nodes • Next-Gen Cloud Infrastructure & 24/7 Client Care Desk`
          }
        ]
      }
    ]
  };

  const formData = new FormData();
  formData.append('payload_json', JSON.stringify(payload));
  formData.append('files[0]', new File([bannerBuf], 'changelog_banner.jpg', { type: 'image/jpeg' }));

  console.log(`Posting Changelog v1.4.0 Components V2 to channel ${channelId}...`);
  const res = await fetch(`https://discord.com/api/v10/channels/${channelId}/messages`, {
    method: 'POST',
    headers: {
      Authorization: `Bot ${token}`
    },
    body: formData
  });

  const data = await res.json();
  if (res.ok) {
    console.log(`SUCCESS! Sent changelog to ${channelId}. Message ID:`, data.id);
    return data;
  } else {
    console.error(`ERROR posting to ${channelId}:`, res.status, JSON.stringify(data, null, 2));
    throw new Error(`Failed to post changelog: ${res.status}`);
  }
}

async function main() {
  // Post to new server
  console.log('--- Posting to NEW server ---');
  await postChangelog(NEW_CHANGELOG_CHANNEL, true);

  // Post to old server as well so both communities see the update
  console.log('--- Posting to OLD server ---');
  await postChangelog(OLD_CHANGELOG_CHANNEL, false);
}

main().catch(console.error);
