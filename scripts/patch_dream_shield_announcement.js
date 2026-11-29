const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const targetChannelId = '1573337308529434756'; // 𖹭ᐟ・ᴀɴɴᴏᴜɴᴄᴇᴍᴇɴᴛꜱ
const messageId = '1576156147914645538';
const ticketChannelUrl = 'https://discord.com/channels/1573272872737181696/1573281601775870043';
const websiteUrl = 'https://www.dreamnodes.cloud';
const clientUrl = 'https://client.dreamnodes.cloud';

// Bot Custom Emojis (Native to DreamNodes)
const E = {
  logo: '<a:dn_anim_2:1574104149631701133>',
  emblem: '<a:dn_anim_13:1574104195999596615>',
  shield: '<:shield:1574105318617518080>',
  flash: '<a:blue_flash_gn:1574104336735141938>',
  cloud: '<a:clouds_gif:1574104444617097276>',
  magic: '<a:crystal:1574104488191463444>',
  infinite: '<a:infinite:1574104669708623922>',
  bandwidth: '<:bandwith55:1574105446959030282>',
  server: '<:blurpleserver:1574105511513554994>',
  sword: '<a:pvp_sword_gif:1574104926047707278>',
  bedrock: '<:bedrock:1574105476927463589>',
  barrier: '<:barrier:1574105464281628923>',
  check: '<a:thehell_check:1574105125608362155>',
  star: '<a:hrcx_star:1574104660258586705>',
  node: '<a:nodeon:1574104825459904592>',
  lock: '<:tc_lock:1574106381378920590>',
  chart: '<:chart_up:1574105572087959682>',
  arrow: '<a:animatedarrowbluelite:1574104177334816849>',
  verified: '<a:verified_blue:1574105151596531862>',
  ticket: '<a:maketicket:1574104743788118116>'
};

const payload = {
  flags: 32768, // IS_COMPONENTS_V2
  content: '',
  embeds: [],
  allowed_mentions: { parse: ['everyone', 'roles'] },
  components: [
    {
      type: 17, // Borderless Container V2
      accent_color: null,
      components: [
        // 1. Header with Bot Custom Logo & Shield
        {
          type: 10,
          content:
            `# ${E.logo} **DREAM SHIELD™ // PUBLIC LAUNCH** ${E.flash}\n` +
            `## ${E.shield} **NEXT-GEN DDOS MITIGATION & ANYCAST DEFENSE** ${E.emblem}\n\n` +
            `> ${E.star} **The wait is officially over — Enterprise Defense for everyone.**\n` +
            `> Want to bulletproof a **Minecraft server**, protect a **single Cloud VPS**, or secure your **entire network infrastructure**? **Dream Shield™** is now live and publicly open to all!`
        },
        // 2. Divider
        {
          type: 14,
          divider: true,
          spacing: 1
        },
        // 3. Highlight: Cloudflare Magic Transit
        {
          type: 10,
          content:
            `### ${E.magic} **POWERED BY CLOUDFLARE MAGIC TRANSIT** ${E.cloud}\n` +
            `> ${E.arrow} **330+ Global Scrubbing Centers**\n` +
            `> Attack traffic is intercepted, filtered, and nullified at the closest geographical edge across 330+ cities worldwide before it ever reaches our host nodes.\n` +
            `> \n` +
            `> ${E.arrow} **Line-Rate BGP Anycast Defense**\n` +
            `> Leveraging Cloudflare's massive 300+ Tbps edge capacity, volumetric multi-vector floods (SYN, UDP, NTP, SSDP amplification) are scrubbed in sub-milliseconds.\n` +
            `> \n` +
            `> ${E.arrow} **Zero Origin Exposure & Pure Low Latency**\n` +
            `> Your real origin IP is 100% hidden behind clean Anycast transit. Enjoy buttery-smooth sub-20ms gaming pings with zero packet loss, zero jitter, and zero downtime.`
        },
        // 4. Divider
        {
          type: 14,
          divider: true,
          spacing: 1
        },
        // 5. Technical Specs
        {
          type: 10,
          content:
            `### ${E.bandwidth} **TECHNICAL MITIGATION MATRIX** ${E.chart}\n` +
            `\`\`\`yaml\n` +
            `Network Core       : Cloudflare Magic Transit & BGP Anycast\n` +
            `Scrubbing Scale    : 1.2+ Tbps Automated Line-Rate Capacity\n` +
            `Global Edge Reach  : 330+ Scrubbing Centers Worldwide\n` +
            `Packet Inspection  : Layer 3/4 Network + Layer 7 Game Engine\n` +
            `Origin Security    : 100% Concealed / Zero IP Leakage\n` +
            `SLA Performance    : 99.99% Uptime with Sub-Second Threat Failover\n` +
            `\`\`\``
        },
        // 6. Divider
        {
          type: 14,
          divider: true,
          spacing: 1
        },
        // 7. What Can You Protect
        {
          type: 10,
          content:
            `### ${E.lock} **WHAT CAN YOU SECURE TODAY?** ${E.barrier}\n` +
            `> ${E.sword} **Minecraft & Game Server Shield**\n` +
            `> Precision Layer 7 packet inspection neutralizing null-ping exploits, BungeeCord/Velocity bot floods, invalid handshake storms, and query spam.\n` +
            `> \n` +
            `> ${E.node} **Single Cloud VPS & Dedicated Server Guard**\n` +
            `> Clean, static DDoS-shielded IP tunneling. Stop heavy UDP floods, SYN floods, and volumetric multi-vector attacks from interrupting your services.\n` +
            `> \n` +
            `> ${E.server} **Full Subnet & Autonomous System (/24)**\n` +
            `> Enterprise GRE multi-tunneling and BGP Anycast announcements to protect entire IP blocks with seamless failover and custom firewall rule engines.`
        },
        // 8. Divider
        {
          type: 14,
          divider: true,
          spacing: 1
        },
        // 9. CTA
        {
          type: 10,
          content:
            `### ${E.check} **GET PROTECTED TODAY** ${E.infinite}\n` +
            `Ready to banish downtime and shield your players with enterprise-grade security?\n` +
            `Open a ticket in <#1573281601775870043> or order directly through our portal!\n` +
            `||@everyone||`
        },
        // 10. Divider
        {
          type: 14,
          divider: true,
          spacing: 1
        },
        // 11. Buttons with Custom Emojis
        {
          type: 1,
          components: [
            {
              type: 2,
              style: 5,
              label: 'Deploy Dream Shield',
              emoji: { id: '1574105318617518080', name: 'shield', animated: false },
              url: ticketChannelUrl
            },
            {
              type: 2,
              style: 5,
              label: 'Explore Website',
              emoji: { id: '1574104444617097276', name: 'clouds_gif', animated: true },
              url: websiteUrl
            },
            {
              type: 2,
              style: 5,
              label: 'Client Area',
              emoji: { id: '1574105511513554994', name: 'blurpleserver', animated: false },
              url: clientUrl
            }
          ]
        },
        // 12. Footer
        {
          type: 10,
          content: `-# ${E.verified} Dream Nodes Network Security • Cloudflare Magic Transit Integration • 2026`
        }
      ]
    }
  ]
};

async function patchAnnouncement() {
  const token = process.env.DISCORD_TOKEN;
  if (!token) {
    console.error('Missing DISCORD_TOKEN in .env');
    process.exit(1);
  }

  console.log(`[DREAM SHIELD] Patching announcement with bot-exclusive emojis...`);

  const res = await fetch(`https://discord.com/api/v10/channels/${targetChannelId}/messages/${messageId}`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bot ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  const data = await res.json();
  if (res.ok) {
    console.log('[SUCCESS] Announcement updated with exclusive bot emojis!');
  } else {
    console.error('[ERROR] Failed to update announcement:', res.status, JSON.stringify(data, null, 2));
    process.exit(1);
  }
}

patchAnnouncement();
