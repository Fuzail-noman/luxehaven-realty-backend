const mongoose = require('mongoose');
const Agent = require('../models/Agent');
const Property = require('../models/Property');
const ApiError = require('../utils/ApiError');
const { asyncHandler, requireFields, requireEmail } = require('../utils/helpers');

exports.getAgents = asyncHandler(async (req, res) => {
  const agents = await Agent.find().sort({ rating: -1, salesCount: -1 });
  res.json({ success: true, count: agents.length, data: agents });
});

exports.getAgent = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) throw new ApiError(404, 'Agent not found');
  const agent = await Agent.findById(req.params.id);
  if (!agent) throw new ApiError(404, 'Agent not found');
  const properties = await Property.find({ agent: agent._id, status: 'active' }).sort({ createdAt: -1 });
  res.json({ success: true, data: agent, properties });
});

exports.createAgent = asyncHandler(async (req, res) => {
  requireFields(req.body, ['name', 'email', 'phone']);
  requireEmail(req.body.email);
  const agent = await Agent.create(req.body);
  res.status(201).json({ success: true, data: agent });
});

exports.updateAgent = asyncHandler(async (req, res) => {
  const agent = await Agent.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!agent) throw new ApiError(404, 'Agent not found');
  res.json({ success: true, data: agent });
});

exports.deleteAgent = asyncHandler(async (req, res) => {
  const agent = await Agent.findByIdAndDelete(req.params.id);
  if (!agent) throw new ApiError(404, 'Agent not found');
  res.json({ success: true, message: 'Agent deleted' });
});
