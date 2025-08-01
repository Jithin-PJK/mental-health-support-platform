const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Import Routes
const authRoutes = require('./routes/auth');
const resourceRoutes = require('./routes/resource');
const journalRoutes = require('./routes/journal');
const moodRoutes = require('./routes/mood');

// Use Routes with URL prefixes
app.use('/api/auth', authRoutes);
app.use('/api/resources', resourceRoutes);
app.use('/api/journal', journalRoutes);
app.use('/api/mood', moodRoutes);

// Basic root route to verify server and API running
app.get('/', (req, res) => {
  res.send('API is running');
});

// Database connection and server start
const PORT = process.env.PORT || 5001;

mongoose.connect(process.env.MONGODB_URI, { 
  useNewUrlParser: true, 
  useUnifiedTopology: true,
  // useCreateIndex: true // optional, depending on Mongoose version
})
.then(() => {
  console.log('DB Connected');

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
})
.catch(err => {
  console.error('DB connection error:', err);
});
