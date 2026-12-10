const mongoose = require('mongoose');
const Inquiry = require('../models/Inquiry');
const Tour = require('../models/Tour');
const Property = require('../models/Property');
const { Subscriber } = require('../models/Content');
const ApiError = require('../utils/ApiError');
const { asyncHandler, requireFields, requireEmail, pick } = require('../utils/helpers');

// ---------- Inquiries ----------
exports.createInquiry = asyncHandler(async (req, res) => {
  requireFields(req.body, ['name', 'email', 'message']);
  requireEmail(req.body.email);

  const data = pick(req.body, ['type', 'name', 'email', 'phone', 'subject', 'message']);
  if (req.body.property) {
    if (!mongoose.isValidObjectId(req.body.property) || !(await Property.exists({ _id: req.body.property }))) {
      throw new ApiError(404, 'Property not found');
    }
    data.property = req.body.property;
    data.type = 'property';
  }
  if (req.user) data.user = req.user._id;

  const inquiry = await Inquiry.create(data);
  res.status(201).json({ success: true, message: 'Thank you! An advisor will contact you shortly.', data: inquiry });
});

exports.myInquiries = asyncHandler(async (req, res) => {
  const data = await Inquiry.find({ $or: [{ user: req.user._id }, { email: req.user.email }] })
    .sort({ createdAt: -1 })
    .populate('property', 'title slug images address price');
  res.json({ success: true, data });
});

// ---------- Tours ----------
exports.createTour = asyncHandler(async (req, res) => {
  requireFields(req.body, ['property', 'name', 'email', 'phone', 'date', 'time']);
  requireEmail(req.body.email);

  if (!mongoose.isValidObjectId(req.body.property)) throw new ApiError(400, 'Invalid property id');
  if (!(await Property.exists({ _id: req.body.property }))) throw new ApiError(404, 'Property not found');

  const date = new Date(req.body.date);
  if (Number.isNaN(date.getTime())) throw new ApiError(400, 'Invalid tour date');
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  if (date < startOfToday) throw new ApiError(400, 'Tour date must be today or later');

  const tour = await Tour.create({
    ...pick(req.body, ['property', 'name', 'email', 'phone', 'time', 'tourType', 'notes']),
    date,
    user: req.user?._id,
  });
  res.status(201).json({ success: true, message: 'Tour requested! We will confirm shortly.', data: tour });
});

exports.myTours = asyncHandler(async (req, res) => {
  const data = await Tour.find({ $or: [{ user: req.user._id }, { email: req.user.email }] })
    .sort({ date: 1 })
    .populate('property', 'title slug images address price');
  res.json({ success: true, data });
});

exports.cancelTour = asyncHandler(async (req, res) => {
  const tour = await Tour.findOne({ _id: req.params.id, $or: [{ user: req.user._id }, { email: req.user.email }] });
  if (!tour) throw new ApiError(404, 'Tour not found');
  tour.status = 'cancelled';
  await tour.save();
  res.json({ success: true, data: tour });
});

// ---------- Newsletter ----------
exports.subscribe = asyncHandler(async (req, res) => {
  requireFields(req.body, ['email']);
  requireEmail(req.body.email);
  const email = String(req.body.email).toLowerCase();
  await Subscriber.updateOne({ email }, { $setOnInsert: { email } }, { upsert: true });
  res.status(201).json({ success: true, message: 'You are subscribed. Welcome to LuxeHaven!' });
});
