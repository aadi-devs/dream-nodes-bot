require('dotenv').config();
const token = process.env.DISCORD_TOKEN;
const GUILD_ID = '1468974005238104066'; // New server

function generateSnowflake(offset = 0n) {
  const epoch = 1420070400000n;
  const now = BigInt(Date.now());
  return (((now - epoch) << 22n) + offset).toString();
}

// Map of animated emojis to ensure in the guild
const REQUIRED_ANIMATED_EMOJIS = [
  { key: 'minecraft', id: '1574104772330389595', name: 'dn_minecraft' },
  { key: 'nodeon', id: '1574104825459904592', name: 'dn_vps' },
  { key: 'bots', id: '1574104363821965444', name: 'dn_bots' },
  { key: 'worldrainbow', id: '1574104164353573029', name: 'dn_domains' },
  { key: 'chat', id: '1574104431463633087', name: 'dn_chat' },
  { key: 'announce', id: '1574104243315413104', name: 'dn_announce' },
  { key: 'updates', id: '1574105160563687586', name: 'dn_updates' },
  { key: 'giveaway', id: '1574104598698791003', name: 'dn_giveaway' },
  { key: 'stars', id: '1574105090963411055', name: 'dn_stars' },
  { key: 'rocket', id: '1574104980074274888', name: 'dn_rocket' }
];

async function ensureGuildEmojis() {
  const currentEmojis = await (await fetch(`https://discord.com/api/v10/guilds/${GUILD_ID}/emojis`, {
    headers: { Authorization: `Bot ${token}` }
  })).json();

  const emojiMap = {};

  for (const target of REQUIRED_ANIMATED_EMOJIS) {
    const existing = currentEmojis.find(e => e.name === target.name || e.name === target.key);
    if (existing) {
      emojiMap[target.key] = { id: existing.id, name: existing.name, animated: existing.animated };
      continue;
    }

    try {
      const imgRes = await fetch(`https://cdn.discordapp.com/emojis/${target.id}.gif?size=96&quality=lossless`);
      if (!imgRes.ok) continue;
      const buf = Buffer.from(await imgRes.arrayBuffer());
      const base64 = `data:image/gif;base64,${buf.toString('base64')}`;

      const uploadRes = await fetch(`https://discord.com/api/v10/guilds/${GUILD_ID}/emojis`, {
        method: 'POST',
        headers: {
          Authorization: `Bot ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: target.name,
          image: base64
        })
      });

      if (uploadRes.ok) {
        const uploadedData = await uploadRes.json();
        console.log(`[EMOJI UPLOADED] ${uploadedData.name} (${uploadedData.id})`);
        emojiMap[target.key] = { id: uploadedData.id, name: uploadedData.name, animated: true };
      } else {
        console.warn(`[EMOJI UPLOAD FAILED] ${target.name}:`, await uploadRes.text());
      }
    } catch (err) {
      console.error(`[EMOJI COPY ERROR] ${target.name}:`, err.message);
    }
  }

  return emojiMap;
}

async function setupOnboarding() {
  console.log('Ensuring animated emojis exist on guild...');
  const emojis = await ensureGuildEmojis();

  // Role IDs in new server
  const ROLE_ANNOUNCEMENTS = '1576498203627356200';
  const ROLE_UPDATES = '1576498199479189597';
  const ROLE_GIVEAWAYS = '1576498195968565371';

  // ALL 36 Public Text Channels (Excluding ticket categories, private tickets & ticket logs)
  const allPublicChannels = [
    '1576498662287212624', // ⓓ・ᴅʀᴇᴀᴍ-ɴᴏᴅᴇꜱ
    '1576498672445689918', // 𖹭ᐟ・ᴡᴇʟᴄᴏᴍᴇ
    '1576498680532570333', // ♡・ꜱᴇʀᴠᴇʀ-ɪɴꜰᴏ
    '1576498684240072917', // 𖹭ᐟ・ᴅᴏɴᴛ-ᴍꜱɢ-ʜᴇʀᴇ
    '1576498688010878998', // 𖹭ᐟ・ᴛᴇʀᴍꜱ-ᴀɴᴅ-ʀᴇꜰᴜɴᴅ-ᴘᴏʟɪᴄʏ
    '1576498691504742410', // 𖹭ᐟ・ᴀɴɴᴏᴜɴᴄᴇᴍᴇɴᴛꜱ
    '1576498694969106465', // 𖹭ᐟ・ᴜᴘᴅᴀᴛᴇꜱ
    '1576498699306147992', // 𖹭ᐟ・ᴄʜᴀɴɢᴇʟᴏɢꜱ
    '1576498703055851530', // 𖹭ᐟ・ɪɴꜰʀᴀꜱᴛʀᴜᴄᴛᴜʀᴇ
    '1576498706667016334', // 𖹭ᐟ・ʏᴏᴜᴛᴜʙᴇ-ᴄʀᴇᴀᴛᴏʀꜱ
    '1576498710412533870', // ♘・ʙᴜᴅɢᴇᴛ-ᴘʟᴀɴꜱ
    '1576498714736992348', // ♘・ᴀᴅᴠᴀɴᴄᴇ-ᴘʟᴀɴꜱ
    '1576498719577079928', // ♘・ᴏꜰꜰᴇʀꜱ
    '1576498726594158703', // ♘・ɪɴᴛᴇʟ-ᴠᴘꜱ-ᴘʟᴀɴꜱ
    '1576498730767482941', // ♘・ᴀᴍᴅ-ᴇᴘʏᴄ-ᴠᴘꜱ
    '1576498735045677107', // ♘・ꜱɪɴɢᴀᴘᴏʀᴇ-ɪɴᴛᴇʟ-ᴠᴘꜱ
    '1576498738719891527', // ♘・ꜱɪɴɢᴀᴘᴏʀᴇ-ᴀᴍᴅ-ᴠᴘꜱ
    '1576498742381776958', // ♘・ᴀᴜᴄᴛɪᴏɴꜱ
    '1576498746286678067', // ⚜・ᴅᴅᴏꜱ-ᴘʀᴏᴛᴇᴄᴛɪᴏɴ
    '1576498760685453394', // ⚜・ʜᴏꜱᴛɪɴɢ-ᴘʟᴀɴꜱ
    '1576498764686954561', // ⚜・ɢʀᴏᴡ-ᴡɪᴛʜ-ᴜꜱ
    '1576498769195704330', // ⚜・ᴅᴏᴍᴀɪɴ-ᴘʟᴀɴꜱ
    '1576498773230616688', // ⚜・ʙᴏᴛ-ʜᴏꜱᴛɪɴɢ
    '1576498777643294750', // ⚜・ʀᴅᴘ-ᴘʟᴀɴꜱ
    '1576498781510172833', // ⚜・ᴡᴇʙ-ʜᴏꜱᴛɪɴɢ
    '1576498785566064801', // ⚜・ꜱᴛᴏʀᴀɢᴇ-ꜱᴇʀᴠᴇʀꜱ
    '1576498789320101910', // ⚜・ᴏᴛʜᴇʀ-ᴏꜰꜰᴇʀꜱ
    '1576498793027735633', // ➤・ɪɴᴠɪᴛᴇ-ᴘᴇʀᴋꜱ
    '1576498796836163595', // ➤・ʙᴏᴏꜱᴛ-ᴘᴇʀᴋꜱ
    '1576498800602906728', // ➤・ɢɪᴠᴇᴀᴡᴀʏꜱ
    '1576498804197163081', // ⊘・ʜᴏᴡ-ᴛᴏ-ʙᴜʏ
    '1576498808685076601', // ⊘・ᴄʀᴇᴀᴛᴇ-ᴛɪᴄᴋᴇᴛ
    '1576498817174339615', // ⊘・ᴡᴇʙꜱɪᴛᴇ-ᴘᴀʏᴍᴇɴᴛ
    '1576498820970188830', // ✦・ɢᴇɴᴇʀᴀʟ-ᴄʜᴀᴛ
    '1576498824661434418', // ✦・ʀᴇᴠɪᴇᴡꜱ
    '1576498840629153866'  // ✦・ʙᴏᴛ-ᴄᴏᴍᴍᴀɴᴅꜱ
  ];

  let offset = 1n;

  const prompts = [
    // Prompt 1: Hosting & Exploration Interests
    {
      id: generateSnowflake(offset++),
      title: 'What are you looking to host or explore with Dream Nodes?',
      single_select: false,
      required: true,
      in_onboarding: true,
      type: 0,
      options: [
        {
          id: generateSnowflake(offset++),
          title: 'Minecraft Server Hosting',
          description: 'High-frequency AMD/Intel nodes, Paper, Purpur, Forge & Fabric',
          emoji: emojis.minecraft || { name: '🎮' },
          role_ids: [],
          channel_ids: ['1576498710412533870', '1576498714736992348']
        },
        {
          id: generateSnowflake(offset++),
          title: 'Cloud VPS & Dedicated Compute',
          description: 'AMD EPYC™ & Intel Xeon VPS in India, Germany & Singapore',
          emoji: emojis.nodeon || { name: '⚡' },
          role_ids: [],
          channel_ids: ['1576498726594158703', '1576498730767482941']
        },
        {
          id: generateSnowflake(offset++),
          title: 'Discord Bot & App Hosting',
          description: '24/7 continuous uptime for Node.js, Python, Java & Rust',
          emoji: emojis.bots || { name: '🤖' },
          role_ids: [],
          channel_ids: ['1576498773230616688']
        },
        {
          id: generateSnowflake(offset++),
          title: 'Web, Domains & RDP Services',
          description: 'Custom domain DNS, cPanel hosting, RDP & storage arrays',
          emoji: emojis.worldrainbow || { name: '🌐' },
          role_ids: [],
          channel_ids: ['1576498781510172833', '1576498769195704330', '1576498777643294750']
        },
        {
          id: generateSnowflake(offset++),
          title: 'Community & Chatting',
          description: 'Connect with server creators, developers & gamers',
          emoji: emojis.chat || { name: '💬' },
          role_ids: [],
          channel_ids: ['1576498820970188830']
        }
      ]
    },

    // Prompt 2: Notification & Ping Roles
    {
      id: generateSnowflake(offset++),
      title: 'Which notifications and updates would you like to receive?',
      single_select: false,
      required: false,
      in_onboarding: true,
      type: 0,
      options: [
        {
          id: generateSnowflake(offset++),
          title: 'Announcements & News',
          description: 'Official Dream Nodes platform news, milestones & notices',
          emoji: emojis.announce || { name: '📢' },
          role_ids: [ROLE_ANNOUNCEMENTS],
          channel_ids: []
        },
        {
          id: generateSnowflake(offset++),
          title: 'Changelogs & Updates',
          description: 'System expansions, new features & control panel additions',
          emoji: emojis.updates || { name: '⚙️' },
          role_ids: [ROLE_UPDATES],
          channel_ids: []
        },
        {
          id: generateSnowflake(offset++),
          title: 'Giveaways & Drops',
          description: 'Free hosting credits, promotional drops & events',
          emoji: emojis.giveaway || { name: '🎉' },
          role_ids: [ROLE_GIVEAWAYS],
          channel_ids: []
        }
      ]
    }
  ];

  const payload = {
    prompts,
    default_channel_ids: allPublicChannels,
    enabled: true,
    mode: 0
  };

  console.log('Sending full Onboarding configuration to Discord API...');
  const res = await fetch(`https://discord.com/api/v10/guilds/${GUILD_ID}/onboarding`, {
    method: 'PUT',
    headers: {
      Authorization: `Bot ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  const data = await res.json();
  if (res.ok) {
    console.log('SUCCESS! Discord Onboarding is fully configured with all 36 public channels default!');
  } else {
    console.error('FAILED to set up onboarding:', res.status, JSON.stringify(data, null, 2));
  }
}

// Export for execution when user approves
module.exports = { setupOnboarding };

if (require.main === module) {
  setupOnboarding().catch(console.error);
}
