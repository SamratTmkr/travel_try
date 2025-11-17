const express = require('express');
const router = express.Router();
const flightController = require('../controllers/flightController');
const { protect, admin } = require('../middleware/authMiddleware');

// Public routes
router.get('/', flightController.getFlights);
// More specific routes first
router.get('/:id/seats', flightController.getAvailableSeats);
router.get('/:id', flightController.getFlightById);

// Protected Admin routes
router.post(
  '/',
  protect,
  admin,
  flightController.validateFlight,
  flightController.createFlight
);

router.put(
  '/:id',
  protect,
  admin,
  flightController.validateFlight,
  flightController.updateFlight
);

router.delete(
  '/:id',
  protect,
  admin,
  flightController.deleteFlight
);

// Export the router
module.exports = router;
