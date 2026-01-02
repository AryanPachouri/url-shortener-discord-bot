const shortid = require("shortid");
const URL = require("../models/url");

async function handlegenerateNewShortURL(req, res) {
  console.log("=== NEW REQUEST ===");
  console.log("BODY:", req.body);
  console.log("HEADERS AUTH:", req.headers.authorization);
  console.log("USER:", req.user);
  const isApiRequest = !!req.headers.authorization;

  const url = req.body.url || req.body.originalUrl;

  if (!url) {
    if (isApiRequest) {
      return res.status(400).json({ error: "URL is required" });
    }
    return res.status(400).render("home", { error: "URL is required" });
  }

  let finalUrl = url;
  if (!finalUrl.startsWith("http://") && !finalUrl.startsWith("https://")) {
    finalUrl = "https://" + finalUrl;
  }

  const shortID = shortid();

  await URL.create({
    shortId: shortID,
    redirectURL: finalUrl,
    visitHistory: [],
    createdBy:
      req.user.role === "BOT" ? "DISCORD_BOT" : req.user._id.toString(),
    creatorType: req.user.role === "BOT" ? "BOT" : "USER",
  });

  const shortUrl = `http://localhost:8001/url/${shortID}`;

  // ✅ API response (Discord bot)
  if (isApiRequest) {
    return res.status(201).json({ shortUrl });
  }

  // ✅ Browser response
  return res.render("home", { shortURL: shortUrl });
}

async function handleRedirect(req, res) {
  const shortId = req.params.shortId;
  const entry = await URL.findOneAndUpdate(
    { shortId: shortId },
    { $push: { visitHistory: { timestamp: Date.now() } } }
  );
  if (!entry) {
    return res.status(404).json({ error: "Short URL not found" });
  }
  return res.redirect(entry.redirectURL);
}

async function handleGetAnalytics(req, res) {
  const shortId = req.params.shortId;
  const result = await URL.findOne({ shortId });
  if (!result) return res.status(404).json({ error: "Short URL not found" });
  return res.json({
    tolatClicks: result.visitHistory.length,
    anlytics: result.visitHistory,
  });
}
module.exports = {
  handlegenerateNewShortURL,
  handleRedirect,
  handleGetAnalytics,
};
