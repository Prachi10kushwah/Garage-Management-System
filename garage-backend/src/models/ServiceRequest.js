const mongoose = require('mongoose');

const serviceRequestSchema = new mongoose.Schema(
  {
    vehicle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Vehicle',
      required: true
    },
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Customer',
      required: true
    },
    description: {
      type: String,
      required: true
    },
    status: {
      type: String,
      enum: ['pending', 'in_progress', 'completed'],
      default: 'pending'
    },
    assignedMechanic: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    estimatedCost: {
      type: Number
    },
    actualCost: {
      type: Number
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('ServiceRequest', serviceRequestSchema);
