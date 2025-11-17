const mongoose = require('mongoose');

const hotelSchema = new mongoose.Schema({
  name: { type: String, required: true },
  images: { type: [String], default: [] },
  address: { type: String },
  city: { type: String },
  country: { type: String },
  rating: { type: Number, default: 0 },
  amenities: { type: [String], default: [] },
  reviewScore: { type: Number, default: 0 },
  description: { type: String, default: '' },
  reviewCount: { type: Number, default: 0 },
  price: { type: Number, default: 0 },
  freeCancellation: { type: Boolean, default: false },
  breakfastIncluded: { type: Boolean, default: false },
  wifi: { type: Boolean, default: false },
  parking: { type: Boolean, default: false },
  pool: { type: Boolean, default: false },
  distanceFromCenter: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Hotel', hotelSchema);

