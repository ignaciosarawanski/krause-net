require('dotenv').config();  // Load environment variables

const express = require('express');
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// Temporary route (just to verify the app is working)
app.get('/', (req, res) => {
  res.send('Server is running!');
});

module.exports = app;
