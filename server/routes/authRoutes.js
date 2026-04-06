const express = require("express");
const { signup, adminSignup, login, logout } = require("../controllers/authController");

const router = express.Router();

router.post("/signup", signup);
router.post("/admin-signup", adminSignup);
router.post("/login", login);
router.post("/logout", logout);

module.exports = router;
