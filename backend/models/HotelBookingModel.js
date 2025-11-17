const mongoose = require('mongoose');
const { ObjectId } = mongoose.Schema;

const hotelBookingSchema = new mongoose.Schema({
  hotelId: { type: String, required: true },
  hotelName: { type: String, required: true },
  user: { type: ObjectId, ref: 'User', required: false },
  checkIn: { type: Date, required: true },
  checkOut: { type: Date, required: true },
  guests: { type: Number, required: true, default: 1 },
  rooms: { type: Number, required: true, default: 1 },
  totalPrice: { type: Number, required: true },
  status: { type: String, enum: ['booked', 'cancelled', 'pending'], default: 'booked' },
  bookingReference: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('HotelBooking', hotelBookingSchema);
