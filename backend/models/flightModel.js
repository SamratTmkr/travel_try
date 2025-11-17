const mongoose = require('mongoose');
const { ObjectId } = mongoose.Schema;

const locationSchema = new mongoose.Schema({
  airport: {
    type: String,
    required: true,
    trim: true
  },
  city: {
    type: String,
    required: true,
    trim: true
  },
  country: {
    type: String,
    required: true,
    trim: true
  },
  terminal: String,
  gate: String,
  datetime: {
    type: Date,
    required: true
  }
});

const fareSchema = new mongoose.Schema({
  economy: {
    type: Number,
    required: true,
    min: 0
  },
  business: {
    type: Number,
    required: true,
    min: 0
  },
  firstClass: {
    type: Number,
    required: true,
    min: 0
  }
});

const flightSchema = new mongoose.Schema({
  flightNumber: {
    type: String,
    required: true,
    trim: true,
    uppercase: true
  },
  airline: {
    type: String,
    required: true,
    trim: true
  },
  aircraft: {
    type: String,
    required: true,
    trim: true
  },
  departure: {
    type: locationSchema,
    required: true
  },
  arrival: {
    type: locationSchema,
    required: true
  },
  duration: {
    type: Number, // in minutes
    required: true,
    min: 0
  },
  fares: {
    type: fareSchema,
    required: true
  },
  availableSeats: {
    economy: {
      type: Number,
      required: true,
      min: 0
    },
    business: {
      type: Number,
      required: true,
      min: 0
    },
    firstClass: {
      type: Number,
      required: true,
      min: 0
    }
  },
  status: {
    type: String,
    enum: ['scheduled', 'delayed', 'departed', 'arrived', 'cancelled'],
    default: 'scheduled'
  },
  stops: [{
    type: locationSchema
  }],
  createdBy: {
    type: ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for better query performance
flightSchema.index({ 'departure.city': 1, 'arrival.city': 1, 'departure.datetime': 1 });
flightSchema.index({ flightNumber: 1, 'departure.datetime': 1 }, { unique: true });

// Virtual for flight duration in hours and minutes
flightSchema.virtual('durationFormatted').get(function() {
  const hours = Math.floor(this.duration / 60);
  const minutes = this.duration % 60;
  return `${hours}h ${minutes}m`;
});

// Pre-save hook to validate departure and arrival times
flightSchema.pre('save', function(next) {
  if (this.departure.datetime >= this.arrival.datetime) {
    throw new Error('Arrival time must be after departure time');
  }
  next();
});

module.exports = mongoose.model('Flight', flightSchema);
