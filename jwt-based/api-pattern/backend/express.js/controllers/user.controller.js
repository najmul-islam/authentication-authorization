const asyncHandler = require("express-async-handler");
const User = require("../models/user.model");

// public user data (never send the password)
const toPublicUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
});

// POST /api/user/register
const register = asyncHandler(async (req, res) => {
  const { name, password } = req.body;
  const email = (req.body.email || "").trim().toLowerCase();

  // check required fields
  if (!name || !email || !password) {
    res.status(400);
    throw new Error("Missing required fields");
  }

  // check if user exists
  const userExists = await User.findOne({ email });
  if (userExists) {
    res.status(400);
    throw new Error("Email already in use");
  }

  // create user (the password is hashed in the model's pre-save hook)
  const user = await User.create({ name, email, password });

  res.status(201).json({
    message: "User registered successfully",
    user: toPublicUser(user),
  });
});

// POST /api/user/login
const login = asyncHandler(async (req, res) => {
  const { password } = req.body;
  const email = (req.body.email || "").trim().toLowerCase();

  if (!email || !password) {
    res.status(400);
    throw new Error("Email and password are required");
  }

  const user = await User.findOne({ email });

  // same message for "no user" and "wrong password",
  // so nobody can find out which emails are registered
  if (!user || !(await user.isValidPassword(password))) {
    res.status(401);
    throw new Error("Invalid email or password");
  }

  res.status(200).json({
    message: "Login successful",
    user: toPublicUser(user),
    token: user.generateToken(),
  });
});

// GET /api/user/profile (protected by isUser)
const profile = asyncHandler(async (req, res) => {
  res.status(200).json({ user: toPublicUser(req.user) });
});

// GET /api/user/logout
// JWT is stateless: the server keeps nothing, so logout happens on the
// client by deleting the token. This route only confirms it.
const logout = asyncHandler(async (req, res) => {
  res.status(200).json({ message: "Logged out successfully" });
});

module.exports = {
  register,
  login,
  profile,
  logout,
};
