const mongoose = require('mongoose');
const crypto = require('crypto');
const { slugify } = require('../utils/helpers');

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Title is required'], trim: true, maxlength: 140 },
    slug: { type: String, unique: true, index: true },
    description: { type: String, required: [true, 'Description is required'] },
    price: { type: Number, required: [true, 'Price is required'], min: 0 },
    listingType: { type: String, enum: ['sale', 'rent'], default: 'sale' },
    propertyType: {
      type: String,
      enum: ['house', 'apartment', 'villa', 'condo', 'townhouse', 'penthouse', 'land'],
      required: true,
    },
    status: { type: String, enum: ['active', 'pending', 'sold', 'rented'], default: 'active' },
    bedrooms: { type: Number, default: 0, min: 0 },
    bathrooms: { type: Number, default: 0, min: 0 },
    areaSqFt: { type: Number, required: true, min: 0 },
    lotSizeSqFt: { type: Number, min: 0 },
    yearBuilt: Number,
    garage: { type: Number, default: 0 },
    address: {
      street: { type: String, required: true, trim: true },
      neighborhood: { type: String, trim: true },
      city: { type: String, required: true, trim: true },
      state: { type: String, required: true, uppercase: true, trim: true },
      zip: { type: String, required: true, trim: true },
      country: { type: String, default: 'United States' },
    },
    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: {
        type: [Number], // [longitude, latitude]
        required: true,
        validate: {
          validator: (v) => Array.isArray(v) && v.length === 2 && v.every((n) => Number.isFinite(n)),
          message: 'Location needs [longitude, latitude]',
        },
      },
    },
    images: [String],
    videoUrl: String,
    virtualTourUrl: String,
    amenities: [String],
    hoaMonthly: { type: Number, default: 0 },
    propertyTaxYearly: { type: Number, default: 0 },
    agent: { type: mongoose.Schema.Types.ObjectId, ref: 'Agent' },
    featured: { type: Boolean, default: false },
    views: { type: Number, default: 0 },
  },
  { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } }
);

propertySchema.virtual('pricePerSqFt').get(function () {
  return this.areaSqFt ? Math.round(this.price / this.areaSqFt) : 0;
});

propertySchema.pre('validate', function () {
  if (!this.slug && this.title) {
    this.slug = `${slugify(this.title)}-${crypto.randomBytes(2).toString('hex')}`;
  }
});

propertySchema.index({ listingType: 1, status: 1, price: 1 });
propertySchema.index({ 'address.city': 1 });
propertySchema.index({ location: '2dsphere' });

module.exports = mongoose.models.Property || mongoose.model('Property', propertySchema);
