// models/Lawyer.js
const mongoose = require('mongoose');

const lawyerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, unique: true },
  title: { type: String, default: 'Advocate' },
  specialization: { type: String },
  location: { type: String },
  experience: { type: Number },
  bio: { type: String },
  photo: { type: String, default: '' },
  rating: { type: Number, default: 0 },
  reviewCount: { type: Number, default: 0 },
  price: { type: Number, default: 999 },
  packages: [
    {
      name: String,
      description: String,
      price: Number,
      features: [String]
    }
  ],
  badges: [String],
  isAvailable: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Lawyer', lawyerSchema);
