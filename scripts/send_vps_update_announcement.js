require('dotenv').config();
const { E, B } = require('../src/emojis');

const TOKEN = process.env.DISCORD_TOKEN;
const CHANNEL_ID = '1576498694969106465'; // #𖹭ᐟ・ᴜᴘᴅᴀᴛᴇꜱ in new server
const GUILD_ID = '1468974005238104066';
const TICKETS_CHANNEL_ID = '1576498808685076601';
const CLIENT_ROLE_ID = '1576498215195250779';

async function sendAnnouncement() {
  const payload = {
    flags: 32768, // IS_COMPONENTS_V2
    allowed_mentions: {
      parse: ['everyone', 'roles']
    },
    components: [
      {
        type: 10,
        content: '@everyone'
      },
      {
        type: 17, // Borderless Container
        accent_color: null,
        components: [
          // 1. Header
          {
            type: 10,
            content:
              `# ${E.gearsLoading} **DREAM NODES ┃ INFRASTRUCTURE MAINTENANCE** ${E.sparkles}\n\n` +
              `> ${E.announce} **Scheduled VPS Hypervisor Restarts & Performance Optimization**\n` +
              `> ${E.lightning} Controlled host-node reboot cycle across all Cloud VPS & VDS environments.`
          },
          // 2. Divider
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          // 3. Technical Purpose
          {
            type: 10,
            content:
              `### ${E.clouds} **Why Are VPS Nodes Being Restarted?**\n` +
              `> ${E.arrowBlue} **Memory & Buffer Cache Reclamation:** Purging stale hypervisor buffer caches, flushing dirty memory pages, and resetting virtualization pools for maximum RAM throughput.\n` +
              `> ${E.arrowBlue} **NVMe Controller & I/O Optimization:** Recalibrating enterprise Gen4 NVMe arrays to maintain sustained 7,000+ MB/s transfer speeds and sub-millisecond I/O queues.\n` +
              `> ${E.arrowBlue} **CPU Clock & Governor Tuning:** Refreshing CPU core frequency governors across our high-frequency AMD Ryzen & Intel Xeon nodes to ensure peak 100% single-thread clock stability.\n` +
              `> ${E.arrowBlue} **Hypervisor & Kernel Hardening:** Applying essential host-level stability patches to keep all virtual machines secure and operating at peak efficiency.`
          },
          // 4. Divider
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          // 5. Telemetry Matrix
          {
            type: 10,
            content:
              `### ${E.settings} **MAINTENANCE TELEMETRY MATRIX**\n` +
              `\`\`\`yaml\n` +
              `Maintenance Scope : Scheduled Rolling Node Restart\n` +
              `Affected Clusters : Intel Xeon, AMD EPYC & Ryzen VPS / VDS\n` +
              `Regions           : India, Singapore & Germany Node Arrays\n` +
              `Expected Impact   : ~2 - 5 Minutes per instance (Rolling Reboot)\n` +
              `Data Integrity    : 100% Preserved (Zero data loss / NVMe safe)\n` +
              `Status            : In Progress / Executing\n` +
              `\`\`\``
          },
          // 6. Divider
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          // 7. Client Instructions
          {
            type: 10,
            content:
              `### ${E.security} **Important Client Advisory**\n` +
              `> ${E.arrowBlue} **Automatic Instance Boot:** Your virtual server will automatically power back on as soon as its host hypervisor completes the reboot.\n` +
              `> ${E.arrowBlue} **Auto-Start Services:** Applications configured with \`systemd\`, Docker auto-restart, or PM2 will resume running automatically upon boot.\n` +
              `> ${E.arrowBlue} **Data Safety:** All files, databases, configurations, and static IP addresses are fully retained.\n` +
              `> ${E.arrowBlue} **Support Assistance:** If your VPS does not come back online within 10 minutes, please submit a ticket in <#${TICKETS_CHANNEL_ID}>.`
          },
          // 8. Divider
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          // 9. SLA Banner
          {
            type: 10,
            content:
              `${E.tick5} High-Frequency Performance Cores • Unmetered Gen4 NVMe Arrays • 99.9% Uptime SLA\n\n` +
              `${E.chat} **Questions or need assistance?** Open a ticket in <#${TICKETS_CHANNEL_ID}> ||<@&${CLIENT_ROLE_ID}>||`
          },
          // 10. Divider
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          // 11. Action Row (Buttons)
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
                label: 'Open Support Ticket',
                url: `https://discord.com/channels/${GUILD_ID}/${TICKETS_CHANNEL_ID}`,
                emoji: B.ticket
              },
              {
                type: 2,
                style: 5,
                label: 'Official Website',
                url: 'https://dreamnodes.cloud',
                emoji: B.fireWorld
              }
            ]
          },
          // 12. Footer
          {
            type: 10,
            content: `-# ${E.verifiedBlue} Dream Nodes Operations • High-Performance Cloud VPS Infrastructure`
          }
        ]
      }
    ]
  };

  console.log('Dispatching announcement to channel:', CHANNEL_ID);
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
