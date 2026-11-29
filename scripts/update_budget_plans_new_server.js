require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { E, B } = require('../src/emojis');

async function updateBudgetPlans() {
  const token = process.env.DISCORD_TOKEN;
  const channelId = '1576498710412533870'; // # ♘・ʙᴜᴅɢᴇᴛ-ᴘʟᴀɴꜱ (New server)
  const messageId = '1576499794724257873'; // Existing message
  const advancePlansChannelId = '1576498714736992348'; // # ♘・ᴀᴅᴠᴀɴᴄᴇ-ᴘʟᴀɴꜱ (New server)
  const ticketChannelUrl = 'https://discord.com/channels/1468974005238104066/1576498808685076601';
  const advancePlansUrl = `https://discord.com/channels/1468974005238104066/${advancePlansChannelId}`;
  const websiteUrl = 'https://dreamnodes.cloud';

  const bannerPath = path.join(__dirname, '..', 'assets', 'budget_plans_banner.jpg');
  if (!fs.existsSync(bannerPath)) {
    throw new Error(`Banner not found: ${bannerPath}`);
  }
  const bannerBuf = fs.readFileSync(bannerPath);

  const containerComponents = [
    // 1. Header
    {
      type: 10,
      content:
        `# ${E.minecraft} **DREAM NODES ┃ Budget Minecraft Plans**\n` +
        `> ${E.fireWorld} Maximum resources, dedicated memory, and NVMe performance at pocket-friendly pricing.`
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
            url: 'attachment://budget_plans_banner.jpg'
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
    // 5. Hardware Highlights
    {
      type: 10,
      content:
        `### ${E.settings} **Hardware & Infrastructure Highlights**\n` +
        `> ${E.tick5} **Control Panel:** Pterodactyl access, SFTP file management & split port allocation.\n` +
        `> \n` +
        `> ${E.arrowBlue} **Databases & Backups:** Free MySQL databases with automated snapshot recovery.\n` +
        `> \n` +
        `> ${E.arrowBlue} **Network Protection:** 10 Gbps DDoS mitigation (for high-threat filtering, see <#${advancePlansChannelId}>).`
    },
    // 6. Divider
    {
      type: 14,
      divider: true,
      spacing: 1
    },
    // 7. Entry & Starter Tiers (2GB, 4GB, 6GB)
    {
      type: 10,
      content:
        `### ${E.fireBlue} **Entry & Starter Tiers**\n` +
        `> ${E.arrowBlue} **Pro Nano [ 2 GB ]** ➔ ${E.cash} **\`₹88 /mo\`**\n` +
        `> ✦ **\`2 GB RAM\`** ┃ **\`150% CPU\`** ┃ **\`40 GB NVMe\`** ┃ **\`1 Gbps\`**\n` +
        `> \n` +
        `> ${E.arrowBlue} **Pro Lite [ 4 GB ]** ➔ ${E.cash} **\`₹175 /mo\`**\n` +
        `> ✦ **\`4 GB RAM\`** ┃ **\`200% CPU\`** ┃ **\`75 GB NVMe\`** ┃ **\`1 Gbps\`**\n` +
        `> \n` +
        `> ${E.arrowBlue} **Pro Basic [ 6 GB ]** ➔ ${E.cash} **\`₹260 /mo\`**\n` +
        `> ✦ **\`6 GB RAM\`** ┃ **\`300% CPU\`** ┃ **\`110 GB NVMe\`** ┃ **\`1 Gbps\`**`
    },
    // 8. Divider
    {
      type: 14,
      divider: true,
      spacing: 1
    },
    // 9. Community & Creator Tiers (8GB, 12GB, 16GB, 24GB, 32GB)
    {
      type: 10,
      content:
        `### ${E.lightning} **Community & Creator Tiers**\n` +
        `> ${E.arrowBlue} **Pro Start [ 8 GB ]** ➔ ${E.cash} **\`₹350 /mo\`**\n` +
        `> ✦ **\`8 GB RAM\`** ┃ **\`400% CPU\`** ┃ **\`150 GB NVMe\`** ┃ **\`1 Gbps\`**\n` +
        `> \n` +
        `> ${E.arrowBlue} **Pro Advance [ 12 GB ]** ➔ ${E.cash} **\`₹525 /mo\`**\n` +
        `> ✦ **\`12 GB RAM\`** ┃ **\`500% CPU\`** ┃ **\`200 GB NVMe\`** ┃ **\`1 Gbps\`**\n` +
        `> \n` +
        `> ${E.arrowBlue} **Pro Plus [ 16 GB ]** ➔ ${E.cash} **\`₹700 /mo\`**\n` +
        `> ✦ **\`16 GB RAM\`** ┃ **\`600% CPU\`** ┃ **\`250 GB NVMe\`** ┃ **\`1 Gbps\`**\n` +
        `> \n` +
        `> ${E.arrowBlue} **Elite Community [ 24 GB ]** ➔ ${E.cash} **\`₹1,050 /mo\`**\n` +
        `> ✦ **\`24 GB RAM\`** ┃ **\`700% CPU\`** ┃ **\`350 GB NVMe\`** ┃ **\`1 Gbps\`**\n` +
        `> \n` +
        `> ${E.arrowBlue} **Elite Plus [ 32 GB ]** ➔ ${E.cash} **\`₹1,400 /mo\`**\n` +
        `> ✦ **\`32 GB RAM\`** ┃ **\`800% CPU\`** ┃ **\`500 GB NVMe\`** ┃ **\`1 Gbps\`**`
    },
    // 10. Divider
    {
      type: 14,
      divider: true,
      spacing: 1
    },
    // 11. High-Capacity & Network Tiers (48GB, 64GB, 128GB, 256GB)
    {
      type: 10,
      content:
        `### ${E.rocket} **High-Capacity & Network Tiers**\n` +
        `> ${E.arrowBlue} **Enterprise [ 48 GB ]** ➔ ${E.cash} **\`₹2,100 /mo\`**\n` +
        `> ✦ **\`48 GB RAM\`** ┃ **\`1200% CPU\`** ┃ **\`750 GB NVMe\`** ┃ **\`1 Gbps\`**\n` +
        `> \n` +
        `> ${E.arrowBlue} **Enterprise Plus [ 64 GB ]** ➔ ${E.cash} **\`₹2,800 /mo\`**\n` +
        `> ✦ **\`64 GB RAM\`** ┃ **\`1600% CPU\`** ┃ **\`1 TB NVMe SSD\`** ┃ **\`1 Gbps\`**\n` +
        `> \n` +
        `> ${E.arrowBlue} **Titan Colossus [ 128 GB ]** ➔ ${E.cash} **\`₹5,600 /mo\`**\n` +
        `> ✦ **\`128 GB RAM\`** ┃ **\`3200% CPU\`** ┃ **\`2 TB NVMe SSD\`** ┃ **\`1 Gbps\`**\n` +
        `> \n` +
        `> ${E.arrowBlue} **Titan Max [ 256 GB ]** ➔ ${E.cash} **\`₹11,200 /mo\`**\n` +
        `> ✦ **\`256 GB RAM\`** ┃ **\`6400% CPU\`** ┃ **\`4 TB NVMe SSD\`** ┃ **\`1 Gbps\`**`
    },
    // 12. Divider
    {
      type: 14,
      divider: true,
      spacing: 1
    },
    // 13. Dedicated IPv4 Add-On
    {
      type: 10,
      content:
        `### ${E.world} **Dedicated IPv4 & Port Add-On**\n` +
        `> ${E.arrowBlue} **Dedicated IPv4 + Default Port (25565):** ${E.cash} **\`₹350 /mo\`**\n` +
        `> ${E.sparkles} Connect directly using your domain without entering any port numbers!`
    },
    // 14. Divider
    {
      type: 14,
      divider: true,
      spacing: 1
    },
    // 15. Action Row Link Buttons
    {
      type: 1,
      components: [
        {
          type: 2,
          style: 5,
          label: 'Order via Ticket',
          url: ticketChannelUrl,
          emoji: B.maketicket
        },
        {
          type: 2,
          style: 5,
          label: 'Advance Plans',
          url: advancePlansUrl,
          emoji: B.minecraft
        },
        {
          type: 2,
          style: 5,
          label: 'Official Website',
          url: websiteUrl,
          emoji: B.fireWorld
        }
      ]
    },
    // 16. Footer
    {
      type: 10,
      content: `-# ${E.verifiedBlue} Dream Nodes • High-Resource Budget Minecraft Hosting • Instant Provisioning`
    }
  ];

  const payload = {
    flags: 32768,
    content: '',
    embeds: [],
    attachments: [{ id: 0, filename: 'budget_plans_banner.jpg' }],
    components: [
      {
        type: 17,
        accent_color: null,
        components: containerComponents
      }
    ]
  };

  const formData = new FormData();
  formData.append('files[0]', new File([bannerBuf], 'budget_plans_banner.jpg', { type: 'image/jpeg' }));
  formData.append('payload_json', JSON.stringify(payload));

  console.log(`Patching Budget Plans message ${messageId} in new server channel ${channelId}...`);
  const res = await fetch(`https://discord.com/api/v10/channels/${channelId}/messages/${messageId}`, {
    method: 'PATCH',
    headers: { Authorization: `Bot ${token}` },
    body: formData
  });

  const data = await res.json();
  if (res.ok) {
    console.log('SUCCESS! Budget Plans updated with 2 GB, 4 GB, and 6 GB plans in the new server:', data.id);
  } else {
    console.error('FAILED to patch message:', res.status, JSON.stringify(data, null, 2));
  }
}

updateBudgetPlans().catch(console.error);
