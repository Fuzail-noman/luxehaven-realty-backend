const mongoose = require('mongoose');

const tourSchema = new mongoose.Schema(
  {
    property: { type: mongoose.Schema.Types.ObjectId, ref: 'Property', required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    date: { type: Date, required: true },
    time: { type: String, required: true }, // e.g. "10:30 AM"
    tourType: { type: String, enum: ['in-person', 'virtual'], default: 'in-person' },
    notes: { type: String, maxlength: 1000 },
    status: { type: String, enum: ['pending', 'confirmed', 'cancelled', 'completed'], default: 'pending' },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Tour || mongoose.model('Tour', tourSchema);
