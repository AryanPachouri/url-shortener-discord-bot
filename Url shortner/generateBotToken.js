require("dotenv").config();
const jwt = require("jsonwebtoken");

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET not found in .env");
}

const token = jwt.sign(
  {
    _id: "discord-bot",
    name: "Discord Bot",
    role: "BOT",
  },
  process.env.JWT_SECRET,
  { expiresIn: "365d" }
);

console.log("\nBOT JWT:\n");
console.log(token);
