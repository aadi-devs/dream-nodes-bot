require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const { REST, Routes } = require('discord.js');
const { musicCommands } = require('../src/music');
const { SlashCommandBuilder } = require('discord.js');

const token = process.env.DISCORD_TOKEN;
const clientId = process.env.DISCORD_CLIENT_ID || '1573271779915337811';
const GUILDS = ['1573272872737181696', '1468974005238104066'];

const commands = [
  new SlashCommandBuilder().setName('ping').setDescription('Check bot and Discord Gateway latency'),
  new SlashCommandBuilder().setName('status').setDescription('Display Dream Nodes infrastructure and node health'),
  new SlashCommandBuilder().setName('plans').setDescription('Browse Dream Nodes server and VPS hosting plans'),
  new SlashCommandBuilder().setName('testwelcome').setDescription('Preview the animated welcome message in the welcome channel'),
  new SlashCommandBuilder().setName('add').setDescription('Add a user to this support ticket channel').addUserOption(o => o.setName('user').setDescription('The user to add').setRequired(true)),
  new SlashCommandBuilder().setName('remove').setDescription('Remove a user from this support ticket channel').addUserOption(o => o.setName('user').setDescription('The user to remove').setRequired(true)),
  new SlashCommandBuilder().setName('pingfounder').setDescription('Request assistance from server Founders for this ticket (Staff only)'),
  new SlashCommandBuilder().setName('review').setDescription('Submit a customer review for Dream Nodes hosting services'),
  new SlashCommandBuilder().setName('respond').setDescription('Post an official owner/staff response to a customer review')
    .addStringOption(o => o.setName('review_id').setDescription('Review ID').setRequired(true))
    .addStringOption(o => o.setName('response').setDescription('Response message').setRequired(true)),
  new SlashCommandBuilder().setName('syncroles').setDescription('Scan and assign the Member role to all members missing it (Staff only)'),
  ...musicCommands
].map(cmd => cmd.toJSON());

async function run() {
  const rest = new REST({ version: '10' }).setToken(token);
  for (const g of GUILDS) {
    console.log(`Deploying slash commands to guild ${g}...`);
    await rest.put(Routes.applicationGuildCommands(clientId, g), { body: commands });
    console.log(`Successfully deployed commands to guild ${g}`);
  }
}

run().catch(console.error);
