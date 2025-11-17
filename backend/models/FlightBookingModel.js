const mongoose = require('mongoose');
const { ObjectId } = mongoose.Schema;

const flightBookingSchema = new mongoose.Schema({
  flight: { type: ObjectId, ref: 'Flight', required: true },
  user: { type: ObjectId, ref: 'User', required: false },
  passengers: { type: Number, required: true, min: 1, default: 1 },
  cabinClass: { type: String, enum: ['economy', 'business', 'firstClass'], default: 'economy' },
  totalPrice: { type: Number, required: true },
  status: { type: String, enum: ['booked', 'cancelled', 'pending'], default: 'booked' },
  bookingReference: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('FlightBooking', flightBookingSchema);
