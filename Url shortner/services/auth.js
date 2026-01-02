const jwt = require("jsonwebtoken");
const secret = process.env.JWT_SECRET;

function createSession(user) {
  return jwt.sign(
    {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role.toUpperCase(), // 🔥 normalize here
    },
    secret,
    { expiresIn: "7d" }
  );
}

function getUserIdFromSession(token) {
  if (!token) return null;
  try {
    return jwt.verify(token, secret);
  } catch {
    return null;
  }
}

module.exports = { createSession, getUserIdFromSession };
