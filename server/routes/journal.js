const express = require('express');
const router = express.Router();
const JournalPost = require('../models/JournalPost');

// GET /api/journal - Get all journal entries
router.get('/', async (req, res) => {
  try {
    // Fetch all entries, most recent first
    const entries = await JournalPost.find().sort({ createdAt: -1 });
    res.json(entries);
  } catch (error) {
    console.error('Error fetching journal entries:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/journal - Submit a new journal entry (anonymous)
router.post('/', async (req, res) => {
  const { content } = req.body;

  if (!content || content.trim() === '') {
    return res.status(400).json({ message: 'Content is required' });
  }

  try {
    const newEntry = new JournalPost({
      content: content.trim(),
      // user: optional, leave undefined for anonymous
    });

    await newEntry.save();

    // Return the saved journal entry
    res.status(201).json(newEntry);
  } catch (error) {
    console.error('Error saving journal entry:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
