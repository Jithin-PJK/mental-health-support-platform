const mongoose = require('mongoose');

const MoodSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  moodValue: { type: Number, min: 1, max: 10, required: true },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Mood', MoodSchema);
