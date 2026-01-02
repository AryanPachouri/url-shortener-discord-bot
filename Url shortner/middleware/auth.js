const { getUserIdFromSession } = require("../services/auth");

function checkForAuthentication(req, res, next) {
  // 1️⃣ Cookie (browser)
  const cookieToken = req.cookies?.sessionId;

  // 2️⃣ Authorization header (Discord / Postman)
  const authHeader = req.headers.authorization;
  const bearerToken = authHeader?.startsWith("Bearer ")
    ? authHeader.split(" ")[1]
    : null;

  // Prefer cookie, fallback to header
  const token = cookieToken || bearerToken;

  if (!token) {
    req.user = null;
    return next();
  }

  const user = getUserIdFromSession(token);
  req.user = user || null;

  return next();
}

function restrictTo(roles) {
  return function (req, res, next) {
    console.log("ALLOWED ROLES:", roles);
    console.log("USER ROLE:", req.user.role);

    if (!req.user) {
      // API request (Discord / Postman)
      if (req.headers.authorization) {
        return res.status(401).json({ error: "Unauthorized" });
      }
      // Browser request
      return res.status(401).render("login", {
        error: "Please login to access this page",
      });
    }

    if (!roles.includes(req.user.role)) {
      // API request
      if (req.headers.authorization) {
        return res.status(403).json({ error: "Forbidden" });
      }
      return res.status(403).end("Forbidden Access");
    }

    return next();
  };
}

module.exports = { checkForAuthentication, restrictTo };
