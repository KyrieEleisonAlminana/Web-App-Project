const mongoose = require('mongoose');

const lostFoundSchema = new mongoose.Schema({
  type: { type: String, enum: ['lost', 'found'], required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  location: String,
  imageUrl: String,
  contactInfo: String,
  status: { type: String, enum: ['lost', 'found', 'returned'], default: 'lost' },
  postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('LostFound', lostFoundSchema);