require("dotenv").config();
const { REST, Routes } = require("discord.js");
const { musicCommands } = require("../src/music");

const TOKEN = process.env.DISCORD_TOKEN;
const CLIENT_ID = process.env.DISCORD_CLIENT_ID || "1573271779915337811";
const NEW_GUILD_ID = "1468974005238104066";

const rest = new REST({ version: "10" }).setToken(TOKEN);

async function deploy() {
  console.log(`Registering slash commands for new guild ${NEW_GUILD_ID}...`);
  // Get all command definitions from index.js
  const commands = [
    ...musicCommands.map(c => c.toJSON ? c.toJSON() : c),
    {
      name: "autoplay",
      description: "Toggle automatic music playback when queue finishes",
      options: [
        {
          name: "mode",
          description: "Turn autoplay on or off",
          type: 3, // STRING
          required: false,
          choices: [
            { name: "Enable Autoplay", value: "on" },
            { name: "Disable Autoplay", value: "off" }
          ]
        }
      ]
    },
    {
      name: "ticket",
      description: "Send ticket panel in this channel"
    },
    {
      name: "review",
      description: "Submit a client review for Dream Nodes",
      options: [
        { name: "rating", description: "Star rating (1 to 5)", type: 4, required: true, min_value: 1, max_value: 5 },
        { name: "service", description: "Service or product you purchased", type: 3, required: true },
        { name: "feedback", description: "Your detailed feedback", type: 3, required: true }
      ]
    },
    {
      name: "review-respond",
      description: "Staff response to a client review",
      options: [
        { name: "review_id", description: "The ID of the review message", type: 3, required: true },
        { name: "response", description: "Staff response message", type: 3, required: true }
      ]
    }
  ];

  await rest.put(Routes.applicationGuildCommands(CLIENT_ID, NEW_GUILD_ID), { body: commands });
  console.log("Successfully registered all slash commands in new guild!");
}

deploy().catch(console.error);
