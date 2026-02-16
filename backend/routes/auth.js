const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Register
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  let user = await User.findOne({ email });
  if (user) return res.status(400).json({ msg: "User exists" });

  const hashed = await bcrypt.hash(password, 10);
  user = new User({ name, email, password: hashed });
  await user.save();

  res.json({ msg: "User registered successfully" });
});

// Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ msg: "Invalid credentials" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

  const payload = { user: { id: user.id } };

  jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1d" }, (err, token) => {
    res.json({ token });
  });
});

module.exports = router;
