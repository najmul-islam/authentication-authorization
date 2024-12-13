const express = require("express");
const router = express.Router();
const { register, login, profile } = require("../controllers/user.controller");
const { isUser } = require("../middlewares/auth.middleware");

router.post("/register", register);
router.post("/login", login);
router.get("/profile", isUser, profile);

module.exports = router;
