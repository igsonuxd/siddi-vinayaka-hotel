/**
 * Shree Siddhi Vinayaka Darshini Udupi Hotel — Backend Server
 * ============================================================
 * Production Node.js/Express server with MongoDB integration.
 * 
 * Environment Variables Required:
 *   - MONGO_URI: MongoDB connection string
 *   - PORT: Server port (default: 5000)
 * 
 * API Endpoints:
 *   - GET  /api/menu          — Fetch all menu items
 *   - POST /api/reservations  — Create a new reservation
 */

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const menuRoutes = require('./routes/menuRoutes');
const reservationRoutes = require('./routes/reservationRoutes');

dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/menu', menuRoutes);
app.use('/api/reservations', reservationRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', restaurant: 'Shree Siddhi Vinayaka Darshini Udupi Hotel' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
