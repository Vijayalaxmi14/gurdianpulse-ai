const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Child = require('../models/Child');
const Parent = require('../models/Parent');

const JWT_SECRET = process.env.JWT_SECRET || 'hackathon_secret_2026';

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role, linkedChildId } = req.body;
    const Model = role === 'parent' ? Parent : Child;
    
    let user = await Model.findOne({ email });
    if (user) return res.status(400).json({ message: 'User already exists' });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const userData = {
      name,
      email,
      password: hashedPassword,
      role
    };

    if (role === 'parent' && linkedChildId) {
      userData.linkedChildId = linkedChildId;
    }

    user = new Model(userData);
    await user.save();

    const token = jwt.sign({ userId: user._id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ token, user: { id: user._id, name, email, role } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Link Child by Email
router.post('/link-child', async (req, res) => {
  try {
    const { parentId, childEmail } = req.body;
    // Case-insensitive lookup
    const child = await Child.findOne({ email: { $regex: new RegExp(`^${childEmail}$`, 'i') } });
    if (!child) return res.status(404).json({ message: "Child not found with this email" });

    const parent = await Parent.findByIdAndUpdate(
      parentId, 
      { linkedChildId: child._id }, 
      { new: true }
    );
    res.json({ message: "Child linked successfully!", childId: child._id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Check both collections for login
    let user = await Child.findOne({ email });
    let role = 'child';
    
    if (!user) {
      user = await Parent.findOne({ email });
      role = 'parent';
    }
    
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ userId: user._id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user._id, name: user.name, email, role: user.role, linkedChildId: user.linkedChildId } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get parent profile
router.get('/parent/:id', async (req, res) => {
  try {
    const parent = await Parent.findById(req.params.id);
    res.json(parent);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
