const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Mood = require('../models/Mood');
const User = require('../models/User');

// Middleware to verify JWT and extract user ID
function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: 'Authorization header missing' });

  const token = authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Token missing' });

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'secretkey');
    req.userId = payload.id;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
}

// Get mood logs for authenticated user
router.get('/', authMiddleware, async (req, res) => {
  try {
    const moods = await Mood.find({ user: req.userId }).sort({ date: -1 });
    res.json(moods);
  } catch (error) {
    console.error('Get moods error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Post a new mood (authenticated)
router.post('/', authMiddleware, async (req, res) => {
  const { moodValue } = req.body;

  if (!moodValue || moodValue < 1 || moodValue > 10) {
    return res.status(400).json({ message: 'Mood value must be between 1 and 10' });
  }

  try {
    // Optional: Prevent multiple entries per day per user if desired
    const mood = new Mood({ user: req.userId, moodValue });
    await mood.save();
    res.status(201).json(mood);
  } catch (error) {
    console.error('Post mood error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
