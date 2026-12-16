require('dotenv').config();
const fs = require('fs');
const path = require('path');

const TOKEN = process.env.DISCORD_TOKEN;
const GUILD_ID = '1468974005238104066';

async function setupDiscovery() {
  // Use the Dream Nodes branded banner (GIF if accepted, fallback to ticket_banner.jpg)
  const gifPath = path.join(__dirname, '..', 'assets', 'dream_nodes_banner_discord.gif');
  const gifB64 = fs.readFileSync(gifPath).toString('base64');
  let discoverySplash = `data:image/gif;base64,${gifB64}`;

  // 1. Patch Guild with branded Dream Nodes banner
  let patchGuildRes = await fetch(`https://discord.com/api/v10/guilds/${GUILD_ID}`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bot ${TOKEN}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      discovery_splash: discoverySplash
    })
  });

  if (!patchGuildRes.ok) {
    console.log('GIF not accepted for discovery_splash, falling back to ticket_banner.jpg...');
    const jpgPath = path.join(__dirname, '..', 'assets', 'ticket_banner.jpg');
    const jpgB64 = fs.readFileSync(jpgPath).toString('base64');
    discoverySplash = `data:image/jpeg;base64,${jpgB64}`;
    patchGuildRes = await fetch(`https://discord.com/api/v10/guilds/${GUILD_ID}`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bot ${TOKEN}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ discovery_splash: discoverySplash })
    });
  }

  const patchGuildData = await patchGuildRes.json();
  console.log('Guild PATCH status:', patchGuildRes.status, 'Discovery Splash:', patchGuildData.discovery_splash);

  // 2. Patch full Discovery Metadata (subcategories, reasons_to_join, about, social_links, keywords)
  const metaRes = await fetch(`https://discord.com/api/v10/guilds/${GUILD_ID}/discovery-metadata`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bot ${TOKEN}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      primary_category_id: 1, // Gaming
      category_ids: [5, 10], // Science & Tech, Entertainment
      keywords: [
        'minecraft hosting',
        'vps hosting',
        'ddos protection',
        'dream nodes',
        'india hosting',
        'game server',
        'bot hosting',
        'cloud vps',
        'pterodactyl',
        'smp hosting'
      ],
      emoji_discoverability_enabled: true,
      reasons_to_join: [
        { emoji_name: '⚡', reason: '20 TPS Lag-Free Minecraft & Cloud VPS Hosting in India & Singapore' },
        { emoji_name: '🛡️', reason: 'DreamShield™ Custom DDoS Protection (Cloudflare Magic Transit + L7)' },
        { emoji_name: '🎟️', reason: '24/7 Dedicated Client Support & Instant Ticket Helpdesk' },
        { emoji_name: '🎁', reason: 'Regular Giveaways, Invite Perks & Special Hosting Offers' }
      ],
      about:
        'Dream Nodes is India\'s premier high-performance Minecraft, Cloud VPS, and Discord Bot hosting provider. Powered by AMD EPYC™ & Intel Xeon processors, Gen4 NVMe arrays, and our custom DreamShield™ DDoS Protection (backed by Cloudflare Magic Transit & custom Layer 7 scrubbing), we deliver rock-solid 20 TPS performance and 99.9% uptime. Join our community for 24/7 support, exclusive offers, and giveaways!'
    })
  });
  const metaData = await metaRes.json();
  console.log('Discovery Metadata PATCH status:', metaRes.status);
  console.log('Discovery Metadata:', JSON.stringify(metaData, null, 2));
}

setupDiscovery().catch(console.error);
