const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema(
  {
    type: { type: String, enum: ['property', 'general', 'sell', 'buy', 'valuation'], default: 'general' },
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, trim: true },
    subject: { type: String, trim: true, maxlength: 140 },
    message: { type: String, required: true, maxlength: 3000 },
    property: { type: mongoose.Schema.Types.ObjectId, ref: 'Property' },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    status: { type: String, enum: ['new', 'contacted', 'closed'], default: 'new' },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Inquiry || mongoose.model('Inquiry', inquirySchema);
