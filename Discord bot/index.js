require("dotenv").config();
const axios = require("axios");
const { Client, Events, GatewayIntentBits } = require("discord.js");

// Create client
const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

// Ready event
client.once(Events.ClientReady, () => {
  console.log(`🤖 Logged in as ${client.user.tag}`);
});

// Slash command handler
client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "short") {
    const url = interaction.options.getString("url");

    try {
      await interaction.deferReply();

      const response = await axios.post(
        "http://localhost:8001/url",
        { originalUrl: url },
        {
          headers: {
            Authorization: `Bearer ${process.env.BOT_JWT}`,
            Accept: "application/json",
          },
        }
      );

      await interaction.editReply(
        `🔗 **Short URL:** ${response.data.shortUrl}`
      );
    } catch (err) {
      if (err.response) {
        console.error("STATUS:", err.response.status);
        console.error("DATA:", err.response.data);
      } else {
        console.error(err.message);
      }

      await interaction.editReply("❌ Failed to shorten URL");
    }
  }
  if (interaction.commandName === "ask") {
    const question = interaction.options.getString("question");

    await interaction.deferReply();

    try {
      const response = await axios.post(
        "http://localhost:8001/ai/ask",
        { prompt: question },
        {
          headers: {
            Authorization: `Bearer ${process.env.BOT_JWT}`,
          },
        }
      );

      await interaction.editReply(response.data.answer);
    } catch (err) {
      await interaction.editReply("❌ Failed to get AI response");
    }
  }
});

// Login
client.login(process.env.DISCORD_TOKEN);
