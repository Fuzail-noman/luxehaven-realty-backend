const User = require('../models/User');
const Property = require('../models/Property');
const Inquiry = require('../models/Inquiry');
const Tour = require('../models/Tour');
const { Subscriber } = require('../models/Content');
const ApiError = require('../utils/ApiError');
const { asyncHandler } = require('../utils/helpers');

exports.overview = asyncHandler(async (req, res) => {
  const [users, properties, activeListings, newInquiries, pendingTours, subscribers, byType, recentInquiries, recentTours] =
    await Promise.all([
      User.countDocuments(),
      Property.countDocuments(),
      Property.countDocuments({ status: 'active' }),
      Inquiry.countDocuments({ status: 'new' }),
      Tour.countDocuments({ status: 'pending' }),
      Subscriber.countDocuments(),
      Property.aggregate([{ $group: { _id: '$propertyType', count: { $sum: 1 } } }]),
      Inquiry.find().sort({ createdAt: -1 }).limit(6).populate('property', 'title slug'),
      Tour.find().sort({ createdAt: -1 }).limit(6).populate('property', 'title slug'),
    ]);

  res.json({
    success: true,
    data: {
      counts: { users, properties, activeListings, newInquiries, pendingTours, subscribers },
      byType: byType.map((t) => ({ type: t._id, count: t.count })),
      recentInquiries,
      recentTours,
    },
  });
});

exports.getUsers = asyncHandler(async (req, res) => {
  const data = await User.find().sort({ createdAt: -1 }).limit(200);
  res.json({ success: true, data });
});

exports.getInquiries = asyncHandler(async (req, res) => {
  const filter = req.query.status ? { status: req.query.status } : {};
  const data = await Inquiry.find(filter).sort({ createdAt: -1 }).limit(200).populate('property', 'title slug');
  res.json({ success: true, data });
});

exports.updateInquiry = asyncHandler(async (req, res) => {
  const inquiry = await Inquiry.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true });
  if (!inquiry) throw new ApiError(404, 'Inquiry not found');
  res.json({ success: true, data: inquiry });
});

exports.deleteInquiry = asyncHandler(async (req, res) => {
  const inquiry = await Inquiry.findByIdAndDelete(req.params.id);
  if (!inquiry) throw new ApiError(404, 'Inquiry not found');
  res.json({ success: true, message: 'Inquiry deleted' });
});

exports.getTours = asyncHandler(async (req, res) => {
  const filter = req.query.status ? { status: req.query.status } : {};
  const data = await Tour.find(filter).sort({ date: 1 }).limit(200).populate('property', 'title slug address');
  res.json({ success: true, data });
});

exports.updateTour = asyncHandler(async (req, res) => {
  const tour = await Tour.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true });
  if (!tour) throw new ApiError(404, 'Tour not found');
  res.json({ success: true, data: tour });
});
