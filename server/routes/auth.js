const express = require('express');
const router = express.Router();
const User = require('../models/User');

// POST /api/auth/register -> Register a new customer user
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, phone, address } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: "Name, email, and password are required." });
    }

    const emailNormalized = email.toLowerCase().trim();

    // Check if email already exists
    const existingUser = await User.findOne({ email: emailNormalized });
    if (existingUser) {
      return res.status(409).json({ error: "Email is already registered." });
    }

    const newUser = new User({
      name: name.trim(),
      email: emailNormalized,
      password: password, 
      role: 'customer',
      phone: (phone || '').trim(),
      address: (address || '').trim()
    });

    const savedUser = await newUser.save();

    // Return session details 
    res.status(201).json({
      name: savedUser.name,
      email: savedUser.email,
      role: savedUser.role,
      phone: savedUser.phone,
      address: savedUser.address
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/auth/login -> Log in user and return session details
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required." });
    }

    const emailNormalized = email.toLowerCase().trim();

    const user = await User.findOne({ email: emailNormalized });
    if (!user || user.password !== password) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    // Return session details (excluding password)
    res.status(200).json({
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone || "",
      address: user.address || ""
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
