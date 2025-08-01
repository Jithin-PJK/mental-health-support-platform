const express = require('express');
const router = express.Router();
const Resource = require('../models/Resource');

// Get all resources (public)
router.get('/', async (req, res) => {
  try {
    const resources = await Resource.find().sort({ createdAt: -1 });
    res.json(resources);
  } catch (error) {
    console.error('Get resources error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// (Optional) Add resource route for admins here

module.exports = router;
