const fs = require('fs');
const path = require('path');

const websiteDir = 'C:\\DreamNodes-Website-Live';
const baseUrl = 'https://dreamnodes.cloud';
const ogImage = `${baseUrl}/assets/og-banner.jpg`;
const logoImage = `${baseUrl}/assets/logo-mark.png`;

// Explicit, high-converting metadata configurations
const pagesConfig = {
  'index.html': {
    canonical: `${baseUrl}/`,
    title: 'DreamNodes | Next-Gen Cloud, VPS & Game Hosting',
    description: 'Deploy ultra-fast cloud & game servers in seconds. Powered by AMD EPYC™ & Intel Xeon with 1.2+ Tbps Dream Shield DDoS defense. Plans from ₹44/mo.',
    keywords: 'host, best host, game hosting, cloud vps host india, cheap minecraft host, discord bot hosting 24/7, rdp server india, ddos protected host',
    pageType: 'WebSite'
  },
  'about.html': {
    canonical: `${baseUrl}/about.html`,
    title: 'About DreamNodes | Next-Gen Cloud & Game Host',
    description: 'Learn about DreamNodes, our Tier-IV datacenters in India and Singapore, high-clock enterprise hardware, and 1.2+ Tbps Dream Shield DDoS defense.',
    keywords: 'about dreamnodes, dreamnodes hosting infrastructure, dream shield ddos'
  },
  'contact.html': {
    canonical: `${baseUrl}/contact.html`,
    title: 'Contact Support & Helpdesk | 24/7 · DreamNodes',
    description: 'Get in touch with DreamNodes technical support. 24/7 Discord ticket desk with sub-15 minute average response times for all hosting inquiries.',
    keywords: 'contact dreamnodes, dreamnodes support, hosting helpdesk'
  },
  'minecraft.html': {
    canonical: `${baseUrl}/minecraft.html`,
    title: 'Minecraft Server Hosting | 20 TPS & Anti-DDoS · DreamNodes',
    description: 'High-performance Minecraft server hosting with guaranteed 20.0 TPS. Supports Paper, Purpur, Forge, Fabric & Bedrock Geyser crossplay from ₹160/mo.',
    keywords: 'minecraft host, minecraft server hosting, cheap minecraft host india, paper mc host, geyser bedrock host, 20 tps minecraft hosting'
  },
  'vps.html': {
    canonical: `${baseUrl}/vps.html`,
    title: 'Cloud VPS Hosting India & Singapore | AMD EPYC · DreamNodes',
    description: 'Tier-IV Cloud VPS in Noida, Mumbai & Singapore Equinix. Dedicated clean static IPv4, full root access, unmetered 1 Gbps port, from ₹499/mo.',
    keywords: 'cloud vps host, vps hosting india, cheap vps noida, amd epyc vps, intel xeon vps, singapore vps equinix'
  },
  'discord-bots.html': {
    canonical: `${baseUrl}/discord-bots.html`,
    title: '24/7 Discord Bot & Script Hosting | Node.js · DreamNodes',
    description: 'Host Discord bots 24/7 with 99.9% uptime. Native support for Node.js, Python, Java, Go, Bun, free MySQL databases, and Pterodactyl from ₹44/mo.',
    keywords: 'discord bot hosting, 24/7 bot host, python bot hosting, nodejs discord bot host, cheap bot host'
  },
  'web-hosting.html': {
    canonical: `${baseUrl}/web-hosting.html`,
    title: 'cPanel Web Hosting | LiteSpeed, NVMe & Free SSL · DreamNodes',
    description: 'High-speed cPanel web hosting with LiteSpeed Enterprise Web Server, pure NVMe storage, free automated SSL, and 1-click WordPress from ₹229/mo.',
    keywords: 'cpanel web hosting, litespeed hosting, cheap web host india, fast wordpress hosting'
  },
  'rdp.html': {
    canonical: `${baseUrl}/rdp.html`,
    title: 'Windows RDP Hosting | Full Administrator Rights · DreamNodes',
    description: 'Pre-activated Windows Server 2022 RDP hosting in Noida Tier-IV datacenter. Full administrator rights, 1 Gbps port, and ECC memory from ₹699/mo.',
    keywords: 'windows rdp host, buy rdp india, cheap admin rdp, windows server 2022 rdp'
  },
  'storage.html': {
    canonical: `${baseUrl}/storage.html`,
    title: 'Enterprise Storage Servers | 1 TB to 5 TB · DreamNodes',
    description: 'High-capacity storage servers for offsite backups, Nextcloud, and file archives with dedicated IPv4 and full root access from ₹1,899/mo.',
    keywords: 'storage server host, backup server, nextcloud hosting, mass storage server india'
  },
  'rewards.html': {
    canonical: `${baseUrl}/rewards.html`,
    title: 'Free Community Hosting Rewards | Boost & Invite Perks · DreamNodes',
    description: 'Get free game and bot servers! Earn up to 8 GB RAM nodes via Discord Server Boosts and up to 12 GB RAM nodes via community invites.',
    keywords: 'free server hosting, free minecraft server, free bot hosting, discord boost rewards host'
  },
  'terms.html': {
    canonical: `${baseUrl}/terms.html`,
    title: 'Terms of Service | DreamNodes Hosting',
    description: 'Official Terms of Service and Acceptable Use Policy governing DreamNodes cloud, VPS, and game hosting services.',
    keywords: 'dreamnodes terms, hosting terms of service'
  },
  'privacy.html': {
    canonical: `${baseUrl}/privacy.html`,
    title: 'Privacy Policy | DreamNodes Hosting',
    description: 'DreamNodes privacy policy detailing how your user data, billing information, and server files are securely protected.',
    keywords: 'dreamnodes privacy policy'
  },
  'refund.html': {
    canonical: `${baseUrl}/refund.html`,
    title: 'Refund & Cancellation Policy | DreamNodes Hosting',
    description: 'Official refund and cancellation policy for all DreamNodes cloud instances, Minecraft nodes, and dedicated services.',
    keywords: 'dreamnodes refund policy'
  },
  'delivery.html': {
    canonical: `${baseUrl}/delivery.html`,
    title: 'Instant Service Delivery Policy | DreamNodes Hosting',
    description: 'Details on automated instant service deployment, credentials dispatch, and node provisioning timelines at DreamNodes.',
    keywords: 'dreamnodes delivery policy, instant provisioning'
  },
  'payment.html': {
    canonical: `${baseUrl}/payment.html`,
    title: 'Payment Methods & Billing Guide | UPI, Cards, Crypto · DreamNodes',
    description: 'Accepted payment methods at DreamNodes: UPI (Google Pay, PhonePe, Paytm), Net Banking, International Debit/Credit Cards, and Crypto.',
    keywords: 'dreamnodes payment methods, buy hosting with upi'
  }
};

const defaultFallback = {
  title: 'DreamNodes | High-Performance Cloud & Game Hosting',
  description: 'Deploy high-performance game servers, Cloud VPS, and bot hosting with 1.2+ Tbps Dream Shield DDoS protection. Instant setup from ₹44/mo.',
  keywords: 'host, best host, game hosting, cloud vps, minecraft host'
};

function generateJsonLd(filename, conf) {
  const schemas = [];

  schemas.push({
    '@context': 'https://schema.org',
    '@type': 'Corporation',
    'name': 'DreamNodes',
    'alternateName': ['Dream Nodes', 'DreamNodes Hosting', 'DreamNodes Cloud'],
    'url': baseUrl,
    'logo': logoImage,
    'description': 'Enterprise-grade cloud and game server hosting provider operating high-performance nodes in India and Singapore.',
    'foundingDate': '2026',
    'sameAs': [
      'https://discord.gg/qKqw393g4E',
      'https://panel.dreamnodes.cloud'
    ],
    'contactPoint': {
      '@type': 'ContactPoint',
      'contactType': 'customer support',
      'url': `${baseUrl}/contact.html`,
      'availableLanguage': ['English', 'Hindi']
    }
  });

  if (filename === 'index.html') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      'name': 'DreamNodes',
      'url': baseUrl,
      'potentialAction': {
        '@type': 'SearchAction',
        'target': `${baseUrl}/?q={search_term_string}`,
        'query-input': 'required name=search_term_string'
      }
    });
  }

  return schemas.map(s => `<script type="application/ld+json">\n${JSON.stringify(s, null, 2)}\n</script>`).join('\n');
}

const files = fs.readdirSync(websiteDir).filter(f => f.endsWith('.html'));

for (const file of files) {
  const filePath = path.join(websiteDir, file);
  let html = fs.readFileSync(filePath, 'utf8');

  const conf = pagesConfig[file] || {
    ...defaultFallback,
    canonical: `${baseUrl}/${file}`,
    title: `${file.replace('.html', '').toUpperCase()} Hosting · DreamNodes`
  };

  const canonicalUrl = conf.canonical || `${baseUrl}/${file}`;
  const title = conf.title;
  const description = conf.description || defaultFallback.description;
  const keywords = conf.keywords || defaultFallback.keywords;

  // Notice explicit Google SERP Favicon specifications
  const metaBlock = `
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="keywords" content="${keywords}">
<meta name="author" content="DreamNodes">
<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
<link rel="canonical" href="${canonicalUrl}">
<meta name="theme-color" content="#07090e">

<!-- Google & Browser Favicons (Strict Google Search Requirements) -->
<link rel="icon" type="image/x-icon" href="/favicon.ico">
<link rel="shortcut icon" href="/favicon.ico">
<link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png">
<link rel="icon" type="image/png" sizes="192x192" href="/favicon-192x192.png">
<link rel="apple-touch-icon" sizes="180x180" href="/assets/logo-mark.png">

<!-- Open Graph / Facebook -->
<meta property="og:type" content="website">
<meta property="og:site_name" content="DreamNodes">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${canonicalUrl}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="DreamNodes - Next-Gen Cloud & Game Hosting">
<meta property="og:locale" content="en_US">

<!-- Twitter Cards -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@DreamNodesHost">
<meta name="twitter:creator" content="@DreamNodesHost">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${ogImage}">

<!-- Structured Data (JSON-LD) for AEO & Search Engines -->
${generateJsonLd(file, conf)}
`;

  if (html.includes('<head>')) {
    html = html.replace(/<title>[\s\S]*?<\/title>/gi, '');
    html = html.replace(/<meta\s+name=["'](description|keywords|author|robots|theme-color|viewport)["'][\s\S]*?>/gi, '');
    html = html.replace(/<meta\s+property=["']og:[\s\S]*?>/gi, '');
    html = html.replace(/<meta\s+name=["']twitter:[\s\S]*?>/gi, '');
    html = html.replace(/<link\s+rel=["'](canonical|icon|shortcut icon|apple-touch-icon)["'][\s\S]*?>/gi, '');
    html = html.replace(/<script\s+type=["']application\/ld\+json["']>[\s\S]*?<\/script>/gi, '');
    html = html.replace(/<meta\s+charset=["'].*?["']>/gi, '');

    html = html.replace('<head>', `<head>\n${metaBlock.trim()}\n`);
    fs.writeFileSync(filePath, html, 'utf8');
  }
}

console.log('✅ Applied Google Favicon specification and clean metadata across all 26 pages!');
