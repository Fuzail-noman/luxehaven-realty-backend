const mongoose = require('mongoose');

const agentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    title: { type: String, default: 'Luxury Real Estate Advisor' },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true },
    photo: String,
    bio: { type: String, default: '' },
    city: String,
    state: String,
    specialties: [String],
    languages: [String],
    experienceYears: { type: Number, default: 1 },
    rating: { type: Number, default: 5, min: 0, max: 5 },
    reviewsCount: { type: Number, default: 0 },
    salesCount: { type: Number, default: 0 },
    social: { linkedin: String, instagram: String, twitter: String },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Agent || mongoose.model('Agent', agentSchema);
