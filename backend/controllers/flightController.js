const Flight = require('../models/flightModel');
const asyncHandler = require('express-async-handler');
const { body, validationResult } = require('express-validator');

// @desc    Create a new flight
// @route   POST /api/flights
// @access  Private/Admin
exports.createFlight = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400);
    throw new Error(errors.array().map(err => err.msg).join('. '));
  }

  const flight = new Flight({
    ...req.body,
    createdBy: req.user._id
  });

  const createdFlight = await flight.save();
  res.status(201).json(createdFlight);
});

// @desc    Get all flights with optional filters
// @route   GET /api/flights
// @access  Public
exports.getFlights = asyncHandler(async (req, res) => {
  const {
    from,
    to,
    departureDate,
    returnDate,
    passengers = 1,
    class: flightClass = 'economy',
    page = 1,
    limit = 10
  } = req.query;

  const query = {};
  
  // Build query based on filters
  if (from) {
    query['departure.city'] = new RegExp(from, 'i');
  }
  if (to) {
    query['arrival.city'] = new RegExp(to, 'i');
  }
  if (departureDate) {
    const start = new Date(departureDate);
    const end = new Date(departureDate);
    end.setDate(end.getDate() + 1);
    query['departure.datetime'] = { $gte: start, $lt: end };
  }
  
  // Ensure there are enough available seats
  const seatsField = `availableSeats.${flightClass}`;
  query[seatsField] = { $gte: parseInt(passengers) };

  const total = await Flight.countDocuments(query);
  const flights = await Flight.find(query)
    .sort({ 'departure.datetime': 1 })
    .limit(limit * 1)
    .skip((page - 1) * limit)
    .lean();

  res.json({
    flights,
    totalPages: Math.ceil(total / limit),
    currentPage: page,
    totalFlights: total
  });
});

// @desc    Get single flight by ID
// @route   GET /api/flights/:id
// @access  Public
exports.getFlightById = asyncHandler(async (req, res) => {
  const flight = await Flight.findById(req.params.id)
    .populate('createdBy', 'name email')
    .lean();

  if (!flight) {
    res.status(404);
    throw new Error('Flight not found');
  }

  res.json(flight);
});

// @desc    Update a flight
// @route   PUT /api/flights/:id
// @access  Private/Admin
exports.updateFlight = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400);
    throw new Error(errors.array().map(err => err.msg).join('. '));
  }

  const flight = await Flight.findById(req.params.id);

  if (!flight) {
    res.status(404);
    throw new Error('Flight not found');
  }

  // Update flight fields
  Object.keys(req.body).forEach(key => {
    flight[key] = req.body[key];
  });

  const updatedFlight = await flight.save();
  res.json(updatedFlight);
});

// @desc    Delete a flight
// @route   DELETE /api/flights/:id
// @access  Private/Admin
exports.deleteFlight = asyncHandler(async (req, res) => {
  const flight = await Flight.findById(req.params.id);

  if (!flight) {
    res.status(404);
    throw new Error('Flight not found');
  }

  await Flight.findByIdAndDelete(req.params.id);
  res.json({ message: 'Flight removed' });
});

// @desc    Get available seats for a flight
// @route   GET /api/flights/:id/seats
// @access  Public
exports.getAvailableSeats = asyncHandler(async (req, res) => {
  const flight = await Flight.findById(req.params.id, 'availableSeats');
  
  if (!flight) {
    res.status(404);
    throw new Error('Flight not found');
  }

  res.json(flight.availableSeats);
});

// Validation rules for flight creation/update
exports.validateFlight = [
  body('flightNumber', 'Flight number is required').notEmpty(),
  body('airline', 'Airline is required').notEmpty(),
  body('aircraft', 'Aircraft is required').notEmpty(),
  body('departure.airport', 'Departure airport is required').notEmpty(),
  body('departure.city', 'Departure city is required').notEmpty(),
  body('departure.country', 'Departure country is required').notEmpty(),
  body('departure.datetime', 'Valid departure date/time is required').isISO8601(),
  body('arrival.airport', 'Arrival airport is required').notEmpty(),
  body('arrival.city', 'Arrival city is required').notEmpty(),
  body('arrival.country', 'Arrival country is required').notEmpty(),
  body('arrival.datetime', 'Valid arrival date/time is required').isISO8601(),
  body('duration', 'Duration is required and must be a positive number').isInt({ min: 1 }),
  body('fares.economy', 'Economy fare is required and must be a positive number').isFloat({ min: 0 }),
  body('fares.business', 'Business fare is required and must be a positive number').isFloat({ min: 0 }),
  body('fares.firstClass', 'First class fare is required and must be a positive number').isFloat({ min: 0 }),
  body('availableSeats.economy', 'Available economy seats is required and must be a non-negative integer').isInt({ min: 0 }),
  body('availableSeats.business', 'Available business seats is required and must be a non-negative integer').isInt({ min: 0 }),
  body('availableSeats.firstClass', 'Available first class seats is required and must be a non-negative integer').isInt({ min: 0 }),
  body('status').optional().isIn(['scheduled', 'delayed', 'departed', 'arrived', 'cancelled']),
  
  // Custom validation for departure/arrival times
  body().custom((value, { req }) => {
    if (req.body.departure && req.body.arrival) {
      const departure = new Date(req.body.departure.datetime);
      const arrival = new Date(req.body.arrival.datetime);
      
      if (arrival <= departure) {
        throw new Error('Arrival time must be after departure time');
      }
    }
    return true;
  })
];
