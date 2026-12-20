const cors = require("cors");

// Frontend origins allowed to call this API.
// Set CLIENT_URL in .env (comma separated) to override.
// Defaults cover VS Code Live Server on port 5500 and 5501.
const allowedOrigins = (
  process.env.CLIENT_URL ||
  "http://127.0.0.1:5500,http://localhost:5500,http://127.0.0.1:5501,http://localhost:5501"
)
  .split(",")
  .map((origin) => origin.trim());

const corsConfig = () => {
  return cors({
    // "*" cannot be used together with credentials: true,
    // so list the exact origins instead
    origin: allowedOrigins,
    credentials: true,
  });
};

module.exports = corsConfig;
