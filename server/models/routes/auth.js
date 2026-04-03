const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();
const SECRET = "secret123";

// REGISTER
router.post("/register", async (req, res) => {
  const { username, password } = req.body;

  const hash = await bcrypt.hash(password, 10);
  const user = new User({ username, password: hash });

  await user.save();
  res.send("Registered");
});

// LOGIN
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username });
  if (!user) return res.status(401).send("Invalid");

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).send("Invalid");

  const token = jwt.sign({ id: user._id }, SECRET);
  res.json({ token });
});

module.exports = router;