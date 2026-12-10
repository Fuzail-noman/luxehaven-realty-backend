const mongoose = require('mongoose');
const User = require('../models/User');
const Property = require('../models/Property');
const ApiError = require('../utils/ApiError');
const { asyncHandler } = require('../utils/helpers');

exports.getFavorites = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate({
    path: 'favorites',
    populate: { path: 'agent', select: 'name photo' },
  });
  res.json({ success: true, data: user.favorites.filter(Boolean) });
});

exports.toggleFavorite = asyncHandler(async (req, res) => {
  const { propertyId } = req.params;
  if (!mongoose.isValidObjectId(propertyId)) throw new ApiError(400, 'Invalid property id');
  if (!(await Property.exists({ _id: propertyId }))) throw new ApiError(404, 'Property not found');

  const has = req.user.favorites.some((id) => String(id) === propertyId);
  const update = has ? { $pull: { favorites: propertyId } } : { $addToSet: { favorites: propertyId } };
  const user = await User.findByIdAndUpdate(req.user._id, update, { new: true });

  res.json({ success: true, saved: !has, favorites: user.favorites.map(String) });
});

// Merge guest favorites (kept in the browser) into the account after login.
exports.syncFavorites = asyncHandler(async (req, res) => {
  const ids = (Array.isArray(req.body.ids) ? req.body.ids : []).filter((id) => mongoose.isValidObjectId(id));
  const valid = await Property.find({ _id: { $in: ids } }).select('_id');
  const user = await User.findByIdAndUpdate(
    req.user._id,
    { $addToSet: { favorites: { $each: valid.map((p) => p._id) } } },
    { new: true }
  );
  res.json({ success: true, favorites: user.favorites.map(String) });
});
