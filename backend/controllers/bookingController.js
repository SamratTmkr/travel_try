const FlightBooking = require('../models/FlightBookingModel');
const HotelBooking = require('../models/HotelBookingModel');
const Flight = require('../models/flightModel');

// Place a flight booking
exports.placeFlightBooking = async (req, res) => {
  try {
    const { flightId, userId, passengers = 1, cabinClass = 'economy', totalPrice } = req.body;
    if (!flightId || !totalPrice) return res.status(400).json({ error: 'Missing required fields' });

    // Create booking reference
    const bookingReference = 'FB-' + Date.now().toString(36).toUpperCase();

    const booking = await FlightBooking.create({
      flight: flightId,
      user: userId,
      passengers,
      cabinClass,
      totalPrice,
      bookingReference
    });

    // Try decrementing seats (best-effort)
    try {
      const flight = await Flight.findById(flightId);
      if (flight) {
        const seatKey = cabinClass === 'business' ? 'business' : cabinClass === 'firstClass' ? 'firstClass' : 'economy';
        if (flight.availableSeats && typeof flight.availableSeats[seatKey] === 'number') {
          flight.availableSeats[seatKey] = Math.max(0, flight.availableSeats[seatKey] - passengers);
          await flight.save();
        }
      }
    } catch (err) {
      console.warn('Failed to update flight seats', err.message);
    }

    res.status(201).json(booking);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Place a hotel booking
exports.placeHotelBooking = async (req, res) => {
  try {
    const { hotelId, hotelName, userId, checkIn, checkOut, guests = 1, rooms = 1, totalPrice } = req.body;
    if (!hotelId || !hotelName || !checkIn || !checkOut || !totalPrice) return res.status(400).json({ error: 'Missing required fields' });

    const bookingReference = 'HB-' + Date.now().toString(36).toUpperCase();

    const booking = await HotelBooking.create({
      hotelId,
      hotelName,
      user: userId,
      checkIn: new Date(checkIn),
      checkOut: new Date(checkOut),
      guests,
      rooms,
      totalPrice,
      bookingReference
    });

    res.status(201).json(booking);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Get bookings for a user
exports.getBookingsByUser = async (req, res) => {
  try {
    const userId = req.params.userId;
    if (!userId) return res.status(400).json({ error: 'Missing userId' });

    const flightBookings = await FlightBooking.find({ user: userId }).populate('flight');
    const hotelBookings = await HotelBooking.find({ user: userId });

    res.json({ flights: flightBookings, hotels: hotelBookings });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};
