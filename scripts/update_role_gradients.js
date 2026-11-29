const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '..', '.env');
const token = fs.readFileSync(envPath, 'utf8').match(/DISCORD_TOKEN=(.*)/)[1].trim();
const guildId = '1573272872737181696';

const hex = (str) => parseInt(str.replace('#', ''), 16);

// Same-tone darker -> lighter gradients for every custom role
const roleGradients = [
  // Executive Leadership
  { id: '1573412727383392427', label: 'Founder',        primary: '#991B1B', secondary: '#FF5252' }, // Deep Crimson -> Scarlet
  { id: '1573414208148738289', label: 'Princess',       primary: '#BE185D', secondary: '#FF85B3' }, // Deep Rose -> Blossom Pink
  { id: '1573412731644805140', label: 'CEO',            primary: '#6B21A8', secondary: '#C084FC' }, // Royal Violet -> Amethyst
  { id: '1573412734698004550', label: 'COO',            primary: '#A21CAF', secondary: '#F472B6' }, // Deep Magenta -> Orchid Pink
  { id: '1573412738074550514', label: 'Manager',        primary: '#4338CA', secondary: '#818CF8' }, // Deep Indigo -> Periwinkle

  // Development & Infrastructure
  { id: '1573412741031530506', label: 'Developer',      primary: '#0F766E', secondary: '#2DD4BF' }, // Deep Teal -> Neon Cyan
  { id: '1573412746689515770', label: 'Sysadmin',       primary: '#1D4ED8', secondary: '#38BDF8' }, // Deep Cobalt -> Electric Sky

  // Staff & Moderation
  { id: '1573412749986365500', label: 'Admin',          primary: '#C81E1E', secondary: '#FB7185' }, // Deep Red -> Sunset Coral
  { id: '1573412753073381477', label: 'Head Mod',       primary: '#C2410C', secondary: '#FB923C' }, // Burnt Amber -> Tangerine
  { id: '1573412756286214306', label: 'Moderator',      primary: '#CA8A04', secondary: '#FDE047' }, // Rich Gold -> Sunburst Yellow
  { id: '1574114981048225953', label: 'Ticket Support', primary: '#0369A1', secondary: '#67E8F9' }, // Ocean Blue -> Ice Aqua
  { id: '1573412759532732567', label: 'Support',        primary: '#15803D', secondary: '#4ADE80' }, // Deep Emerald -> Mint Green
  { id: '1573412762586189844', label: 'Trial Staff',    primary: '#0D9488', secondary: '#5EEAD4' }, // Deep Seafoam -> Bright Jade

  // Partners & Special
  { id: '1573412765769404591', label: 'Partner',        primary: '#3730A3', secondary: '#A78BFA' }, // Royal Blue -> Soft Violet
  { id: '1573412769514917948', label: 'Creator',        primary: '#E11D48', secondary: '#FDA4AF' }, // Deep Berry -> Pastel Rose
  { id: '1573412772488679434', label: 'Booster',        primary: '#C026D3', secondary: '#F47FFF' }, // Deep Fuchsia -> Neon Pink
  { id: '1573412775613694043', label: 'VIP',            primary: '#B45309', secondary: '#FDE68A' }, // Warm Bronze -> Champagne Gold

  // Community & Client Base
  { id: '1573412778620747886', label: 'Client',         primary: '#1E40AF', secondary: '#7DD3FC' }, // Deep Azure -> Sky Blue
  { id: '1573412782202818660', label: 'Member',         primary: '#64748B', secondary: '#E2E8F0' }, // Cool Slate -> Frosted Silver
  { id: '1573412785445019839', label: 'Bots',           primary: '#334155', secondary: '#94A3B8' }, // Charcoal Steel -> Ash Grey

  // Ping / Notification Roles
  { id: '1573412788167123036', label: 'Announcements',  primary: '#3730A3', secondary: '#93C5FD' }, // Slate Indigo -> Soft Blue
  { id: '1573412791908438139', label: 'Updates',        primary: '#155E75', secondary: '#67E8F9' }, // Steel Cyan -> Light Cyan
  { id: '1573412795385520140', label: 'Giveaways',      primary: '#7E22CE', secondary: '#E9D5FF' }, // Deep Plum -> Soft Lavender
];

async function applyGradients() {
  let success = 0;
  let failed = 0;

  for (const role of roleGradients) {
    const res = await fetch(`https://discord.com/api/v10/guilds/${guildId}/roles/${role.id}`, {
      method: 'PATCH',
      headers: {
        Authorization: 'Bot ' + token,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        colors: {
          primary_color: hex(role.primary),
          secondary_color: hex(role.secondary),
        },
      }),
    });

    const data = await res.json();
    if (res.ok && data.colors && data.colors.secondary_color !== null) {
      console.log(`✅ ${role.label.padEnd(15)} | ${role.primary} -> ${role.secondary}`);
      success++;
    } else {
      console.error(`❌ ${role.label.padEnd(15)} | HTTP ${res.status}:`, JSON.stringify(data));
      failed++;
    }

    await new Promise((r) => setTimeout(r, 300));
  }

  console.log(`\nDone! Updated: ${success}, Failed: ${failed}`);
}

applyGradients();
