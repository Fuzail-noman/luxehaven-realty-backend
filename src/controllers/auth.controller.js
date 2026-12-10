const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const { asyncHandler, signToken, requireFields, requireEmail, pick } = require('../utils/helpers');

const sendAuth = (res, status, user) =>
  res.status(status).json({ success: true, token: signToken(user._id), user });

exports.register = asyncHandler(async (req, res) => {
  requireFields(req.body, ['name', 'email', 'password']);
  requireEmail(req.body.email);
  if (String(req.body.password).length < 8) throw new ApiError(400, 'Password must be at least 8 characters');

  const exists = await User.findOne({ email: String(req.body.email).toLowerCase() });
  if (exists) throw new ApiError(409, 'An account with this email already exists');

  // role is never taken from the request body
  const user = await User.create({
    name: req.body.name,
    email: req.body.email,
    password: req.body.password,
    phone: req.body.phone,
  });
  sendAuth(res, 201, user);
});

exports.login = asyncHandler(async (req, res) => {
  requireFields(req.body, ['email', 'password']);
  const user = await User.findOne({ email: String(req.body.email).toLowerCase() }).select('+password');
  if (!user || !(await user.matchPassword(req.body.password))) {
    throw new ApiError(401, 'Incorrect email or password');
  }
  sendAuth(res, 200, user);
});

exports.me = asyncHandler(async (req, res) => {
  res.json({ success: true, user: req.user });
});

exports.updateMe = asyncHandler(async (req, res) => {
  const updates = pick(req.body, ['name', 'phone', 'avatar']);
  Object.assign(req.user, updates);
  await req.user.save();
  res.json({ success: true, user: req.user });
});

exports.changePassword = asyncHandler(async (req, res) => {
  requireFields(req.body, ['currentPassword', 'newPassword']);
  if (String(req.body.newPassword).length < 8) throw new ApiError(400, 'New password must be at least 8 characters');

  const user = await User.findById(req.user._id).select('+password');
  if (!(await user.matchPassword(req.body.currentPassword))) throw new ApiError(401, 'Current password is incorrect');

  user.password = req.body.newPassword;
  await user.save();
  sendAuth(res, 200, user);
});
