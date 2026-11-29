const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '..', '.env');
const token = fs.readFileSync(envPath, 'utf8').match(/DISCORD_TOKEN=(.*)/)[1].trim();
const guildId = '1573272872737181696';
const supportCategoryId = '1573281593060237312'; // ✦----- SUPPORT -----✦
const botId = '1573271779915337811';

// Key Executive & Staff Roles who should see payments
const VIEW_ROLES = [
  '1573412727383392427', // Founder
  '1573414208148738289', // Princess
  '1573412731644805140', // CEO
  '1573412734698004550', // COO
  '1573412738074550514', // Manager
  '1573412741031530506', // Developer
  '1573412746689515770', // Sysadmin
  '1573412749986365500'  // Admin
];

async function createChannelAndWebhook() {
  console.log('Fetching channels...');
  const chs = await fetch(`https://discord.com/api/v10/guilds/${guildId}/channels`, {
    headers: { Authorization: `Bot ${token}` }
  }).then(r => r.json());

  let targetChannel = chs.find(c => 
    c.name.includes('website-payment') || 
    c.name.includes('website-payments')
  );

  if (!targetChannel) {
    console.log('Creating private channel: ⊘・ᴡᴇʙꜱɪᴛᴇ-ᴘᴀʏᴍᴇɴᴛ ...');
    const overwrites = [
      // @everyone -> DENY View Channel
      {
        id: guildId,
        type: 0,
        allow: '0',
        deny: '1024' // VIEW_CHANNEL
      },
      // Bot -> ALLOW full management
      {
        id: botId,
        type: 1,
        allow: '534723919936',
        deny: '0'
      }
    ];

    // Add Executive roles
    for (const roleId of VIEW_ROLES) {
      overwrites.push({
        id: roleId,
        type: 0,
        allow: '66560', // VIEW_CHANNEL + READ_MESSAGE_HISTORY
        deny: '0'
      });
    }

    const res = await fetch(`https://discord.com/api/v10/guilds/${guildId}/channels`, {
      method: 'POST',
      headers: {
        Authorization: `Bot ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: '⊘・ᴡᴇʙꜱɪᴛᴇ-ᴘᴀʏᴍᴇɴᴛ',
        type: 0, // GUILD_TEXT
        parent_id: supportCategoryId,
        topic: 'Private automated notifications and receipts for website orders & payments.',
        permission_overwrites: overwrites
      })
    });

    targetChannel = await res.json();
    if (!targetChannel.id) {
      console.error('Failed to create channel:', targetChannel);
      process.exit(1);
    }
    console.log(`Created channel: ${targetChannel.name} (${targetChannel.id})`);
  } else {
    console.log(`Channel already exists: ${targetChannel.name} (${targetChannel.id})`);
  }

  // Check or create webhook
  console.log('Checking webhooks in channel...');
  const existingWebhooks = await fetch(`https://discord.com/api/v10/channels/${targetChannel.id}/webhooks`, {
    headers: { Authorization: `Bot ${token}` }
  }).then(r => r.json());

  let webhook = existingWebhooks.find(w => w.name === 'Website Payments');

  if (!webhook) {
    console.log('Creating new webhook: Website Payments ...');
    const whRes = await fetch(`https://discord.com/api/v10/channels/${targetChannel.id}/webhooks`, {
      method: 'POST',
      headers: {
        Authorization: `Bot ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: 'Website Payments'
      })
    });

    webhook = await whRes.json();
    if (!webhook.id) {
      console.error('Failed to create webhook:', webhook);
      process.exit(1);
    }
  }

  const webhookUrl = `https://discord.com/api/webhooks/${webhook.id}/${webhook.token}`;
  console.log('\n======================================================');
  console.log('CHANNEL ID:', targetChannel.id);
  console.log('CHANNEL NAME:', targetChannel.name);
  console.log('WEBHOOK ID:', webhook.id);
  console.log('WEBHOOK URL:', webhookUrl);
  console.log('======================================================\n');
}

createChannelAndWebhook();
