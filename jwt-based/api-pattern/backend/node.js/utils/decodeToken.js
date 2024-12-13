const jwt = require("jsonwebtoken");

function decodeToken(token) {
  const decode = jwt.verify(token, process.env.JWT_SECRET);

  return decode;
}

module.exports = decodeToken;
