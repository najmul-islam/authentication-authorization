const jwt = require("jsonwebtoken");

function generateToken(user) {
  const { _id, email } = user;
  const token = jwt.sign({ _id, email }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });

  return token;
}

module.exports = generateToken;
