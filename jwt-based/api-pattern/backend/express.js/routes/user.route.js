const express = require("express");
const router = express.Router();
const {
  register,
  login,
  profile,
  logout,
} = require("../controllers/user.controller");
const { isUser } = require("../middlewares/auth.middleware");

router.post("/register", register);
router.post("/login", login);
router.get("/profile", isUser, profile);
router.get("/logout", logout);

module.exports = router;
