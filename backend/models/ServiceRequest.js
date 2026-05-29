const mongoose = require('mongoose');

const serviceRequestSchema = new mongoose.Schema({
  type: { type: String, enum: ['tutoring', 'consultation', 'research'], required: true },
  title: { type: String, required: true },
  description: String,
  subject: String,
  requestedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, enum: ['pending', 'approved', 'rejected', 'completed'], default: 'pending' },
  scheduledDate: Date,
  deadline: Date,
  respondentsNeeded: Number,
  respondentsCount: Number,
  qualifications: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('ServiceRequest', serviceRequestSchema);