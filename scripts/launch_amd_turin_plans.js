require('dotenv').config();
const { E, B } = require('../src/emojis');

const TOKEN = process.env.DISCORD_TOKEN;
const GUILD_ID = '1468974005238104066';
const MC_PLANS_CATEGORY_ID = '1576498618280448031'; // ✦----- MC PLANS -----✦
const ANNOUNCEMENTS_CHANNEL_ID = '1576498691504742410'; // #𖹭ᐟ・ᴀɴɴᴏᴜɴᴄᴇᴍᴇɴᴛꜱ
const TICKETS_CHANNEL_ID = '1576498808685076601'; // #⊘・ᴄʀᴇᴀᴛᴇ-ᴛɪᴄᴋᴇᴛ

async function launchTurin() {
  // 1. Create #♘・ᴛᴜʀɪɴ-ᴘʟᴀɴꜱ channel under ✦----- MC PLANS -----✦
  const chRes = await fetch(`https://discord.com/api/v10/guilds/${GUILD_ID}/channels`, {
    method: 'POST',
    headers: { Authorization: `Bot ${TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: '♘・ᴛᴜʀɪɴ-ᴘʟᴀɴꜱ',
      type: 0,
      parent_id: MC_PLANS_CATEGORY_ID,
      topic: 'AMD Turin™ (EPYC Zen 5) High-Performance Minecraft Hosting — ₹130/GB • More Powerful Than Ryzen!'
    })
  });
  const ch = await chRes.json();
  if (!chRes.ok) throw new Error('Failed to create channel: ' + JSON.stringify(ch));
  console.log('Created channel:', ch.id, ch.name);

  // 2. Post AMD Turin Plans in #♘・ᴛᴜʀɪɴ-ᴘʟᴀɴꜱ (₹130 / GB)
  const plansPayload = {
    flags: 32768, // IS_COMPONENTS_V2
    components: [
      {
        type: 17, // Borderless Container
        accent_color: null,
        components: [
          {
            type: 10,
            content:
              `# ${E.fireRed} **DREAM NODES ┃ AMD TURIN™ PLANS** ${E.sparkles}\n` +
              `> ${E.lightning} **Next-Gen AMD EPYC™ Turin (Zen 5)** — **More Powerful Than Ryzen!**\n` +
              `> ${E.diamond} **Pricing:** **₹130 / GB** • Built for heavy SMPs, modded servers & massive playerbases.`
          },
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          {
            type: 10,
            content:
              `> ${E.arrowBlue} **Turin Start [ 4 GB ]** ➔ ${E.cash} **\`₹520 /mo\`**\n` +
              `> ✦ **\`4 GB DDR5\`** ┃ **\`2 Dedicated vCPU\`** ┃ **\`40 GB Gen4 NVMe\`** ┃ \`DreamShield™\`\n\n` +
              `> ${E.arrowBlue} **Turin Plus [ 6 GB ]** ➔ ${E.cash} **\`₹780 /mo\`**\n` +
              `> ✦ **\`6 GB DDR5\`** ┃ **\`3 Dedicated vCPU\`** ┃ **\`60 GB Gen4 NVMe\`** ┃ \`DreamShield™\`\n\n` +
              `> ${E.arrowBlue} **Turin Pro [ 8 GB ]** ➔ ${E.cash} **\`₹1,040 /mo\`**\n` +
              `> ✦ **\`8 GB DDR5\`** ┃ **\`4 Dedicated vCPU\`** ┃ **\`80 GB Gen4 NVMe\`** ┃ \`DreamShield™\`\n\n` +
              `> ${E.arrowBlue} **Turin Ultra [ 12 GB ]** ➔ ${E.cash} **\`₹1,560 /mo\`**\n` +
              `> ✦ **\`12 GB DDR5\`** ┃ **\`5 Dedicated vCPU\`** ┃ **\`120 GB Gen4 NVMe\`** ┃ \`DreamShield™\`\n\n` +
              `> ${E.arrowBlue} **Turin Max [ 16 GB ]** ➔ ${E.cash} **\`₹2,080 /mo\`**\n` +
              `> ✦ **\`16 GB DDR5\`** ┃ **\`6 Dedicated vCPU\`** ┃ **\`160 GB Gen4 NVMe\`** ┃ \`DreamShield™\``
          },
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          {
            type: 10,
            content:
              `> ${E.crownRed} **Turin Titan [ 24 GB ]** ➔ ${E.cash} **\`₹3,120 /mo\`**\n` +
              `> ✦ **\`24 GB DDR5\`** ┃ **\`8 Dedicated vCPU\`** ┃ **\`240 GB Gen4 NVMe\`** ┃ \`DreamShield™\`\n\n` +
              `> ${E.crownRed} **Turin Apex [ 32 GB ]** ➔ ${E.cash} **\`₹4,160 /mo\`**\n` +
              `> ✦ **\`32 GB DDR5\`** ┃ **\`10 Dedicated vCPU\`** ┃ **\`320 GB Gen4 NVMe\`** ┃ \`DreamShield™\`\n\n` +
              `> ${E.crownRed} **Turin Mythic [ 48 GB ]** ➔ ${E.cash} **\`₹6,240 /mo\`**\n` +
              `> ✦ **\`48 GB DDR5\`** ┃ **\`12 Dedicated vCPU\`** ┃ **\`480 GB Gen4 NVMe\`** ┃ \`DreamShield™\`\n\n` +
              `> ${E.crownRed} **Turin Godlike [ 64 GB ]** ➔ ${E.cash} **\`₹8,320 /mo\`**\n` +
              `> ✦ **\`64 GB DDR5\`** ┃ **\`16 Dedicated vCPU\`** ┃ **\`640 GB Gen4 NVMe\`** ┃ \`DreamShield™\``
          },
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          {
            type: 10,
            content:
              `${E.tick5} **More Powerful Than Ryzen** • **DreamShield™ DDoS Protection** • **20 TPS Guarantee**\n` +
              `${E.ticket} **Open a ticket in <#${TICKETS_CHANNEL_ID}> to order your AMD Turin™ server!**`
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
                label: 'Order AMD Turin',
                url: `https://discord.com/channels/${GUILD_ID}/${TICKETS_CHANNEL_ID}`,
                emoji: B.ticket
              },
              {
                type: 2,
                style: 5,
                label: 'Client Panel',
                url: 'https://panel.dreamnodes.cloud',
                emoji: B.world
              }
            ]
          },
          {
            type: 10,
            content: `-# ${E.verifiedBlue} Dream Nodes • AMD Turin™ (Zen 5) Extreme Minecraft Hosting`
          }
        ]
      }
    ]
  };

  const plansRes = await fetch(`https://discord.com/api/v10/channels/${ch.id}/messages`, {
    method: 'POST',
    headers: { Authorization: `Bot ${TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(plansPayload)
  });
  const plansData = await plansRes.json();
  if (!plansRes.ok) throw new Error('Failed to post plans: ' + JSON.stringify(plansData));
  console.log('Posted Turin plans:', plansData.id);

  // 3. Post Announcement in #𖹭ᐟ・ᴀɴɴᴏᴜɴᴄᴇᴍᴇɴᴛꜱ
  const announcePayload = {
    flags: 32768, // IS_COMPONENTS_V2
    allowed_mentions: { parse: ['everyone'] },
    components: [
      {
        type: 17, // Borderless Container
        accent_color: null,
        components: [
          {
            type: 10,
            content:
              `# ${E.fireRed} **NEW PROCESSOR LAUNCH • AMD TURIN™ (ZEN 5)** ${E.sparkles}\n` +
              `> ${E.rocket} **More Powerful Than Ryzen!** We've just deployed brand-new **AMD EPYC™ Turin** nodes with dedicated plans now live!`
          },
          {
            type: 14,
            divider: true,
            spacing: 1
          },
          {
            type: 10,
            content:
              `> ${E.lightning} **Why AMD Turin Beats Ryzen:** Built on next-gen **Zen 5** architecture with massive IPC gains, DDR5 memory, and unmatched single-thread + multi-thread speed.\n` +
              `> ${E.money} **Pricing:** Starting at just **₹130 / GB** (4 GB to 64 GB tiers available).\n` +
              `> ${E.security} **Protected by DreamShield™:** Backed by Cloudflare Magic Transit & Custom L7 Scrubbing.\n` +
              `> ${E.minecraft} **Browse Plans:** Check out <#${ch.id}> and open a ticket in <#${TICKETS_CHANNEL_ID}> to order!\n\n` +
              `||@everyone||`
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
                label: 'View Turin Plans',
                url: `https://discord.com/channels/${GUILD_ID}/${ch.id}`,
                emoji: B.minecraft
              },
              {
                type: 2,
                style: 5,
                label: 'Order Now (Ticket)',
                url: `https://discord.com/channels/${GUILD_ID}/${TICKETS_CHANNEL_ID}`,
                emoji: B.ticket
              }
            ]
          },
          {
            type: 10,
            content: `-# ${E.verifiedBlue} Dream Nodes • Next-Gen AMD Turin™ Infrastructure`
          }
        ]
      }
    ]
  };

  const annRes = await fetch(`https://discord.com/api/v10/channels/${ANNOUNCEMENTS_CHANNEL_ID}/messages`, {
    method: 'POST',
    headers: { Authorization: `Bot ${TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(announcePayload)
  });
  const annData = await annRes.json();
  if (!annRes.ok) throw new Error('Failed to post announcement: ' + JSON.stringify(annData));
  console.log('Posted Announcement:', annData.id);
}

launchTurin().catch(console.error);
