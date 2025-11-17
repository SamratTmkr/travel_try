const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');

// POST /api/bookings/flight
router.post('/flight', bookingController.placeFlightBooking);

// POST /api/bookings/hotel
router.post('/hotel', bookingController.placeHotelBooking);

// GET /api/bookings/user/:userId
router.get('/user/:userId', bookingController.getBookingsByUser);

module.exports = router;
