const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { E, B } = require('../src/emojis');

const targetChannelId = '1573337308529434756'; // 𖹭ᐟ・ᴀɴɴᴏᴜɴᴄᴇᴍᴇɴᴛꜱ
const ticketChannelUrl = 'https://discord.com/channels/1573272872737181696/1573281601775870043';
const websiteUrl = 'https://www.dreamnodes.cloud';
const clientUrl = 'https://client.dreamnodes.cloud';

const announcementMarkdown =
`# ${E.shield} **INTRODUCING DREAM SHIELD™ — NEXT-GEN DDOS MITIGATION** ${E.lightning}

> ### ${E.fireBlue} **Enterprise-Grade Network Defense is Now Publicly Available!**
> Want to bulletproof your **Minecraft server**, protect a **single VPS**, or secure your **entire network infrastructure**? **Dream Shield™** is now live and open to the public!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

### ╭─ ✦ [ THE DREAM SHIELD™ ADVANTAGE ]
\`\`\`yaml
Global Scrub Capacity: 1.2+ Tbps Automated BGP Anycast Edge
Mitigation Architecture: Magic Transit & Sub-Millisecond Filtering
Protection Layers: Comprehensive Layer 3/4 + Application Layer 7
Routing Latency: Zero Packet Loss • Sub-20ms APAC & Domestic Routing
\`\`\`

---

### ╭─ ✦ [ WHAT CAN YOU PROTECT WITH DREAM SHIELD? ]
> ${E.arrowBlue} **Minecraft Server Defense**
> Special L7 packet inspection neutralizing null-ping exploits, Bungee/Velocity bot floods, invalid handshake spam, and UUID queries before they ever hit your game instance.

> ${E.arrowBlue} **Individual VPS & Dedicated Server Guard**
> Clean, static DDoS-shielded IP tunneling. Stop heavy UDP floods, SYN floods, and volumetric multi-vector attacks from interrupting your workloads.

> ${E.arrowBlue} **Full Subnet & Network Protection**
> Enterprise GRE tunneling and BGP Anycast announcements to protect entire ranges (/24 subnets) with seamless failover and custom firewall rule engines.

---

### ╭─ ✦ [ HOW TO GET PROTECTED TODAY ]
\`\`\`diff
+ 100% Automated Deployment :: Up and running in under 5 minutes
+ Custom Filtering Engines  :: Fine-tuned profiles for Game, Web & TCP/UDP
+ Instant 24/7 Support      :: Real-time live mitigation monitoring
\`\`\`

Ready to shield your server from attacks? Open a ticket in <#1573281601775870043> or head over to our client portal to get started!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
||@everyone||`;

const payload = {
  flags: 32768, // IS_COMPONENTS_V2
  content: '',
  embeds: [],
  allowed_mentions: { parse: ['everyone', 'roles'] },
  components: [
    {
      type: 17, // Borderless Container
      accent_color: null,
      components: [
        {
          type: 10,
          content: announcementMarkdown
        },
        {
          type: 14,
          divider: true,
          spacing: 1
        },
        {
          type: 1, // Action Row: Buttons
          components: [
            {
              type: 2,
              style: 5,
              label: 'Get Dream Shield',
              emoji: B.shield,
              url: ticketChannelUrl
            },
            {
              type: 2,
              style: 5,
              label: 'Explore Website',
              emoji: B.world,
              url: websiteUrl
            },
            {
              type: 2,
              style: 5,
              label: 'Client Area',
              emoji: B.server,
              url: clientUrl
            }
          ]
        },
        {
          type: 10,
          content: `-# ${E.verifiedBlue} Dream Nodes Network Security • Dream Shield™ Enterprise Mitigation 2026`
        }
      ]
    }
  ]
};

async function postAnnouncement() {
  const token = process.env.DISCORD_TOKEN;
  if (!token) {
    console.error('Missing DISCORD_TOKEN in .env');
    process.exit(1);
  }

  console.log(`[DREAM SHIELD] Posting public announcement to #${targetChannelId}...`);

  const res = await fetch(`https://discord.com/api/v10/channels/${targetChannelId}/messages`, {
    method: 'POST',
    headers: {
      Authorization: `Bot ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  const data = await res.json();
  if (res.ok) {
    console.log('[SUCCESS] Announcement successfully posted! Message ID:', data.id);
  } else {
    console.error('[ERROR] Failed to post announcement:', res.status, JSON.stringify(data, null, 2));
    process.exit(1);
  }
}

postAnnouncement();
