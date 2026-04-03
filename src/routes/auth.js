const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { getDb } = require("../db");

const router = express.Router();

function signToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, name: user.name },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
}

router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "name, email, and password are required" });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: "password must be at least 6 characters" });
  }

  const db = getDb();

  try {
    const existing = await db.get("SELECT id FROM users WHERE email = ?", email.toLowerCase());
    if (existing) {
      return res.status(409).json({ message: "email already exists" });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const result = await db.run(
      "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
      name,
      email.toLowerCase(),
      passwordHash
    );

    const user = await db.get("SELECT id, name, email, created_at FROM users WHERE id = ?", result.lastID);
    const token = signToken(user);

    return res.status(201).json({
      message: "User registered successfully",
      token,
      user,
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to register user" });
  }
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "email and password are required" });
  }

  const db = getDb();

  try {
    const user = await db.get(
      "SELECT id, name, email, password_hash, created_at FROM users WHERE email = ?",
      email.toLowerCase()
    );

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const validPassword = await bcrypt.compare(password, user.password_hash);
    if (!validPassword) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = signToken(user);
    delete user.password_hash;

    return res.json({
      message: "Login successful",
      token,
      user,
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to login" });
  }
});

module.exports = router;
