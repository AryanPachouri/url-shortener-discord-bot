require("dotenv").config();
const { REST, Routes, SlashCommandBuilder } = require("discord.js");

const commands = [
  new SlashCommandBuilder()
    .setName("short")
    .setDescription("Creates a shortened URL")
    .addStringOption((option) =>
      option
        .setName("url") // ✅ MUST MATCH getString("url")
        .setDescription("URL to shorten")
        .setRequired(true)
    )
    .toJSON(),

  new SlashCommandBuilder()
    .setName("ask")
    .setDescription("Ask ChatGPT")
    .addStringOption((option) =>
      option
        .setName("question")
        .setDescription("Your question")
        .setRequired(true)
    )
    .toJSON(),
];

const rest = new REST({ version: "10" }).setToken(process.env.DISCORD_TOKEN);

(async () => {
  try {
    console.log("Started refreshing application (/) commands.");

    await rest.put(Routes.applicationCommands("1453784289056522252"), {
      body: commands,
    });

    console.log("Successfully reloaded application (/) commands.");
  } catch (error) {
    console.error(error);
  }
})();
