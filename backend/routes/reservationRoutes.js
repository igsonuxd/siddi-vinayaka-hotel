/**
 * Reservation API Routes
 * =======================
 * POST /api/reservations — Save a new reservation
 */

const express = require('express');
const router = express.Router();
const Reservation = require('../models/Reservation');

// @route   POST /api/reservations
// @desc    Create a new reservation
// @access  Public
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, date, time, guests } = req.body;

    // Validation
    if (!name || !email || !phone || !date || !time) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const reservation = new Reservation({
      name,
      email,
      phone,
      date,
      time,
      guests: guests || 2,
    });

    const savedReservation = await reservation.save();
    res.status(201).json({
      message: 'Reservation created successfully',
      reservation: savedReservation,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
