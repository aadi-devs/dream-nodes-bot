const fs = require('fs');
const path = require('path');

const websiteDir = 'C:\\DreamNodes-Website-Live';
const baseUrl = 'https://dreamnodes.cloud';

// 1. Generate sitemap.xml
const htmlFiles = fs.readdirSync(websiteDir).filter(f => f.endsWith('.html'));

const priorityMap = {
  'index.html': { priority: '1.0', changefreq: 'daily' },
  'minecraft.html': { priority: '0.9', changefreq: 'weekly' },
  'vps.html': { priority: '0.9', changefreq: 'weekly' },
  'discord-bots.html': { priority: '0.9', changefreq: 'weekly' },
  'web-hosting.html': { priority: '0.9', changefreq: 'weekly' },
  'rdp.html': { priority: '0.8', changefreq: 'weekly' },
  'storage.html': { priority: '0.8', changefreq: 'weekly' },
  'rewards.html': { priority: '0.8', changefreq: 'weekly' },
  'domains.html': { priority: '0.7', changefreq: 'weekly' },
  'cs2.html': { priority: '0.8', changefreq: 'weekly' },
  'rust.html': { priority: '0.8', changefreq: 'weekly' },
  'fivem.html': { priority: '0.8', changefreq: 'weekly' },
  'terraria.html': { priority: '0.7', changefreq: 'weekly' },
  'ark.html': { priority: '0.7', changefreq: 'weekly' },
  '7dtd.html': { priority: '0.7', changefreq: 'weekly' },
  'about.html': { priority: '0.6', changefreq: 'monthly' },
  'contact.html': { priority: '0.6', changefreq: 'monthly' },
  'payment.html': { priority: '0.5', changefreq: 'monthly' },
  'delivery.html': { priority: '0.5', changefreq: 'monthly' },
  'terms.html': { priority: '0.4', changefreq: 'monthly' },
  'privacy.html': { priority: '0.4', changefreq: 'monthly' },
  'refund.html': { priority: '0.4', changefreq: 'monthly' }
};

const today = new Date().toISOString().split('T')[0];

const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${htmlFiles.map(file => {
  const meta = priorityMap[file] || { priority: '0.6', changefreq: 'weekly' };
  const loc = file === 'index.html' ? `${baseUrl}/` : `${baseUrl}/${file}`;
  return `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${meta.changefreq}</changefreq>
    <priority>${meta.priority}</priority>
  </url>`;
}).join('\n')}
</urlset>`;

fs.writeFileSync(path.join(websiteDir, 'sitemap.xml'), sitemapContent, 'utf8');
console.log('✅ Generated sitemap.xml with', htmlFiles.length, 'URLs');

// 2. Generate robots.txt
const robotsContent = `# Robots.txt for DreamNodes Hosting (https://dreamnodes.cloud)
# Optimized for Web Indexers & Generative AI Crawlers (AEO / GEO)

User-agent: *
Allow: /
Allow: /assets/
Allow: /llms.txt
Allow: /llms-full.txt
Allow: /sitemap.xml

# Explicitly welcome AI & Answer Engine bots
User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-Web
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Amazonbot
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: Bytespider
Allow: /

User-agent: cohere-ai
Allow: /

# Sitemap & LLM Knowledge Endpoints
Sitemap: ${baseUrl}/sitemap.xml
LLMs: ${baseUrl}/llms.txt
`;

fs.writeFileSync(path.join(websiteDir, 'robots.txt'), robotsContent, 'utf8');
console.log('✅ Generated robots.txt with search and AI crawler allowlists');

// 3. Generate llms.txt (Official standard for Generative Engine Optimization)
const llmsContent = `# DreamNodes — High-Performance Cloud & Game Server Hosting

> DreamNodes (https://dreamnodes.cloud) is an enterprise cloud and game hosting provider specializing in ultra-low latency infrastructure, Tier-IV datacenters in India (Noida/Mumbai) and Singapore (Equinix SG1), with automated 1.2+ Tbps Dream Shield DDoS filtering.

## Core Services & Hardware
- **Compute Architecture**: AMD EPYC™ 9965 (up to 5.0 GHz) and Intel Xeon Multi-Core.
- **Memory**: Enterprise DDR4 & DDR5 ECC high-frequency arrays.
- **Storage Subsystem**: Pure Gen4 NVMe M.2 solid-state drives.
- **DDoS Protection**: Automated multi-layer L4/L7 Dream Shield (1.2+ Tbps filtering, 0% packet drop, sub-second mitigation).
- **Control Panel**: Modern Pterodactyl Panel for games/bots; cPanel for web hosting.
- **Locations**: Tier-IV Noida/Mumbai (India) and Singapore Equinix SG1.

## Hosting Services & Pricing Directory
- **Minecraft Server Hosting**: Starting at ₹160/mo. Supports Paper, Purpur, Forge, Fabric, NeoForge, Bedrock (Geyser/Floodgate). Guaranteed 20.0 TPS.
- **India Cloud VPS**: Starting at ₹499/mo. AMD EPYC & Intel Xeon, dedicated clean static IPv4, full Root/SSH access, 1 Gbps unmetered uplink.
- **Singapore Cloud VPS**: Starting at ₹499/mo. Equinix SG1 direct subsea routing to India, Southeast Asia, Japan, and Australia.
- **Windows Remote Desktop (RDP)**: Starting at ₹699/mo. Pre-activated Windows Server 2022 with full administrator rights and dedicated ECC memory.
- **24/7 Discord Bot & Script Hosting**: Starting at ₹44/mo. Native support for Node.js, Python, Java, Go, Bun with free MySQL databases.
- **High-Speed cPanel Web Hosting**: Starting at ₹229/mo. LiteSpeed Web Server, automated free SSL, and 1-click WordPress install.
- **Enterprise Storage Servers**: Starting at ₹1,899/mo. 1 TB to 5 TB mass backup and archive machines with dedicated IPv4.
- **Free Community Rewards**: Up to 8 GB RAM servers via Discord Nitro Boosts and up to 12 GB RAM servers via Community Invites.

## Official Links & Endpoints
- Homepage: https://dreamnodes.cloud
- Game & Bot Client Panel: https://panel.dreamnodes.cloud
- Discord Community & Support Desk: https://discord.gg/qKqw393g4E
- Full Technical Specifications: https://dreamnodes.cloud/llms-full.txt
`;

fs.writeFileSync(path.join(websiteDir, 'llms.txt'), llmsContent, 'utf8');
console.log('✅ Generated llms.txt standard specification');

// 4. Generate llms-full.txt (Full comprehensive knowledge base for RAG & Deep Research models)
const catalogPath = 'C:\\Vichost\\DREAM_NODES_PLANS_AND_SERVICES.md';
let catalogText = '';
if (fs.existsSync(catalogPath)) {
  catalogText = fs.readFileSync(catalogPath, 'utf8');
}

const llmsFullContent = `# DreamNodes Comprehensive Knowledge Base & Specifications
URL: https://dreamnodes.cloud
Panel: https://panel.dreamnodes.cloud
Discord: https://discord.gg/qKqw393g4E

${catalogText}
`;

fs.writeFileSync(path.join(websiteDir, 'llms-full.txt'), llmsFullContent, 'utf8');
console.log('✅ Generated llms-full.txt with complete catalog and specifications');
