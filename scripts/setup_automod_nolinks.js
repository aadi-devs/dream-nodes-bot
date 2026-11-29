const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '..', '.env');
const token = fs.readFileSync(envPath, 'utf8').match(/DISCORD_TOKEN=(.*)/)[1].trim();
const guildId = '1573272872737181696';
const ticketLogsChannelId = '1573780018834710548'; // # ⊘・ᴛɪᴄᴋᴇᴛ-ʟᴏɢꜱ

// Ticket categories where links are strictly allowed
const TICKET_CATEGORIES = [
  '1573281628438921246', // ✦----- BUY TICKETS -----✦
  '1573773163605659768', // ✦----- QUERY TICKETS -----✦
  '1573773165539233852', // ✦----- STAFF REPORTS -----✦
  '1573773168177582142', // ✦----- PROBLEM TICKETS -----✦
  '1574378941097975929'  // ✦----- DEALED CLIENTS -----✦
];

// Staff & Bot roles exempt from link restrictions
const EXEMPT_ROLES = [
  '1573412727383392427', // Founder
  '1573414208148738289', // Princess
  '1573412731644805140', // CEO
  '1573412734698004550', // COO
  '1573412738074550514', // Manager
  '1573412741031530506', // Developer
  '1573412746689515770', // Sysadmin
  '1573412749986365500', // Admin
  '1573412753073381477', // Head Mod
  '1573412756286214306', // Moderator
  '1574114981048225953', // Ticket Support
  '1573412759532732567', // Support
  '1573412762586189844', // Trial Staff
  '1573412785445019839'  // Bots
];

async function setupAntiLinkAutoMod() {
  console.log('Fetching existing AutoMod rules...');
  const existingRules = await fetch(`https://discord.com/api/v10/guilds/${guildId}/auto-moderation/rules`, {
    headers: { Authorization: `Bot ${token}` }
  }).then(r => r.json());

  // Check if an existing anti-link rule exists
  const existing = existingRules.find(r => 
    r.name.toLowerCase().includes('anti-link') || 
    r.name.toLowerCase().includes('no link')
  );

  if (existing) {
    console.log(`Deleting existing anti-link rule: ${existing.name} (${existing.id})`);
    await fetch(`https://discord.com/api/v10/guilds/${guildId}/auto-moderation/rules/${existing.id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bot ${token}` }
    });
  }

  const payload = {
    name: 'Anti-Link Protection (Tickets Exempt)',
    event_type: 1, // MESSAGE_SEND
    trigger_type: 1, // KEYWORD (with regex_patterns)
    trigger_metadata: {
      regex_patterns: [
        'https?://[^\\s]+',
        'discord(?:\\.gg|(?:app)?\\.com/invite)/[^\\s]+',
        '(?:www\\.)[^\\s]+',
        '[a-zA-Z0-9.-]+\\.(?:com|net|org|io|xyz|cloud|ru|gg|fun|info|biz|me|online|store|shop|site)(?:/[^\\s]*)?'
      ],
      allow_list: [
        '*dreamnodes.cloud*'
      ]
    },
    actions: [
      {
        type: 1, // BLOCK_MESSAGE
        metadata: {
          custom_message: '⚠️ Links are not allowed in public channels! If you need to share a link, screenshot, or invoice, please open a ticket in #⊘・ᴄʀᴇᴀᴛᴇ-ᴛɪᴄᴋᴇᴛ.'
        }
      },
      {
        type: 2, // SEND_ALERT_MESSAGE
        metadata: {
          channel_id: ticketLogsChannelId
        }
      }
    ],
    enabled: true,
    exempt_roles: EXEMPT_ROLES,
    exempt_channels: TICKET_CATEGORIES
  };

  console.log('Creating official Discord AutoMod Anti-Link rule...');
  const res = await fetch(`https://discord.com/api/v10/guilds/${guildId}/auto-moderation/rules`, {
    method: 'POST',
    headers: {
      Authorization: `Bot ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  const data = await res.json();
  if (res.ok && data.id) {
    console.log('✅ Discord AutoMod Anti-Link rule created successfully!');
    console.log(`Rule ID: ${data.id}`);
    console.log(`Rule Name: ${data.name}`);
    console.log(`Exempt Categories (Tickets): ${data.exempt_channels.length} categories`);
    console.log(`Exempt Staff Roles: ${data.exempt_roles.length} roles`);
  } else {
    console.error('❌ Failed to create AutoMod rule:', res.status, data);
  }
}

setupAntiLinkAutoMod();
