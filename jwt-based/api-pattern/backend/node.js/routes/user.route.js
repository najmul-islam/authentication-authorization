const {
  profile,
  register,
  login,
  logout,
} = require("../controllers/user.controller");

// Frontend origins allowed to call this API.
// Set CLIENT_URL in .env (comma separated) to override.
// Defaults cover VS Code Live Server on port 5500 and 5501.
const allowedOrigins = (
  process.env.CLIENT_URL ||
  "http://127.0.0.1:5500,http://localhost:5500,http://127.0.0.1:5501,http://localhost:5501"
)
  .split(",")
  .map((origin) => origin.trim());

const userRoutes = (req, res) => {
  // Allow CORS only for known frontend origins
  const origin = req.headers.origin;
  if (origin && allowedOrigins.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, OPTIONS"
  );
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  // Handle preflight requests
  if (req.method === "OPTIONS") {
    res.writeHead(204); // No content for preflight response
    res.end();
    return;
  }

  // ignore any query string (?a=b) when matching routes
  const path = req.url.split("?")[0];

  if (path === "/api/user/profile" && req.method === "GET") {
    profile(req, res);
  } else if (path === "/api/user/register" && req.method === "POST") {
    register(req, res);
  } else if (path === "/api/user/login" && req.method === "POST") {
    login(req, res);
  } else if (path === "/api/user/logout" && req.method === "GET") {
    logout(req, res);
  } else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Not Found" }));
  }
};

module.exports = userRoutes;
