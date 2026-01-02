const express = require("express");
const router = express.Router();
const { askChatGPT } = require("../services/openai");
const { restrictTo } = require("../middleware/auth");

router.post(
  "/ask",
  restrictTo(["USER", "ADMIN", "BOT"]),
  async (req, res) => {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "Prompt required" });
    }

    try {
      const answer = await askChatGPT(prompt);
      return res.json({ answer });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "AI request failed" });
    }
  }
);

module.exports = router;
