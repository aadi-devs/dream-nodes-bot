require('dotenv').config();
const fs = require('fs');
const path = require('path');

const TOKEN = process.env.DISCORD_TOKEN;
const GUILD_ID = '1468974005238104066';

async function setupDiscovery() {
  const splashPath = path.join(__dirname, '..', 'assets', 'welcome_banner.jpg');
  const splashB64 = fs.readFileSync(splashPath).toString('base64');
  const discoverySplash = `data:image/jpeg;base64,${splashB64}`;

  // 1. Fetch current guild to preserve existing features
  const guildRes = await fetch(`https://discord.com/api/v10/guilds/${GUILD_ID}`, {
    headers: { Authorization: `Bot ${TOKEN}` }
  });
  const guild = await guildRes.json();
  const features = Array.isArray(guild.features) ? [...guild.features] : [];
  if (!features.includes('DISCOVERABLE')) features.push('DISCOVERABLE');

  // 2. Patch Guild (description, discovery_splash, preferred_locale, DISCOVERABLE)
  const patchGuildRes = await fetch(`https://discord.com/api/v10/guilds/${GUILD_ID}`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bot ${TOKEN}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      description: "India's #1 Minecraft, Cloud VPS & Bot Hosting with DreamShield™ DDoS Protection. 20 TPS & 24/7 Support!",
      discovery_splash: discoverySplash,
      preferred_locale: 'en-US',
      features
    })
  });
  const patchGuildData = await patchGuildRes.json();
  console.log('Guild PATCH status:', patchGuildRes.status);
  if (!patchGuildRes.ok) {
    console.log('Guild PATCH error:', JSON.stringify(patchGuildData, null, 2));
    // Retry without DISCOVERABLE if Discord requires manual toggle or eligibility
    const retryRes = await fetch(`https://discord.com/api/v10/guilds/${GUILD_ID}`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bot ${TOKEN}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        description: "India's #1 Minecraft, Cloud VPS & Bot Hosting with DreamShield™ DDoS Protection. 20 TPS & 24/7 Support!",
        discovery_splash: discoverySplash,
        preferred_locale: 'en-US'
      })
    });
    const retryData = await retryRes.json();
    console.log('Guild PATCH (without DISCOVERABLE) status:', retryRes.status);
    console.log('Discovery Splash:', retryData.discovery_splash);
    console.log('Description:', retryData.description);
  } else {
    console.log('Discovery Splash:', patchGuildData.discovery_splash);
    console.log('Description:', patchGuildData.description);
    console.log('Discoverable:', patchGuildData.features?.includes('DISCOVERABLE'));
  }

  // 3. Patch Discovery Metadata (primary_category_id, keywords, emoji_discoverability_enabled)
  const metaRes = await fetch(`https://discord.com/api/v10/guilds/${GUILD_ID}/discovery-metadata`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bot ${TOKEN}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      primary_category_id: 1, // Gaming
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
      emoji_discoverability_enabled: true
    })
  });
  const metaData = await metaRes.json();
  console.log('Discovery Metadata PATCH status:', metaRes.status);
  console.log('Discovery Metadata:', JSON.stringify(metaData, null, 2));
}

setupDiscovery().catch(console.error);
