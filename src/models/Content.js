const mongoose = require('mongoose');
const crypto = require('crypto');
const { slugify } = require('../utils/helpers');

// ---- Blog posts ----
const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, index: true },
    excerpt: { type: String, required: true },
    content: { type: String, required: true }, // paragraphs separated by blank lines
    cover: String,
    category: { type: String, default: 'Market Insights' },
    author: { type: String, default: 'LuxeHaven Editorial' },
    readTime: { type: Number, default: 5 },
    tags: [String],
    publishedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

postSchema.pre('validate', function () {
  if (!this.slug && this.title) this.slug = `${slugify(this.title)}-${crypto.randomBytes(2).toString('hex')}`;
});

// ---- Testimonials ----
const testimonialSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    role: String,
    location: String,
    avatar: String,
    quote: { type: String, required: true },
    rating: { type: Number, default: 5, min: 1, max: 5 },
  },
  { timestamps: true }
);

// ---- Newsletter subscribers ----
const subscriberSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  },
  { timestamps: true }
);

module.exports = {
  Post: mongoose.models.Post || mongoose.model('Post', postSchema),
  Testimonial: mongoose.models.Testimonial || mongoose.model('Testimonial', testimonialSchema),
  Subscriber: mongoose.models.Subscriber || mongoose.model('Subscriber', subscriberSchema),
};
