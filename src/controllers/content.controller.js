const { Post, Testimonial } = require('../models/Content');
const Property = require('../models/Property');
const Agent = require('../models/Agent');
const ApiError = require('../utils/ApiError');
const { asyncHandler, escapeRegex, paginate, requireFields } = require('../utils/helpers');

// ---------- Blog ----------
exports.getPosts = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.category) filter.category = req.query.category;
  if (req.query.q) {
    const r = new RegExp(escapeRegex(req.query.q), 'i');
    filter.$or = [{ title: r }, { excerpt: r }, { tags: r }];
  }
  const { page, limit, skip } = paginate(req.query, { page: 1, limit: 9, max: 30 });
  const [data, total, categories] = await Promise.all([
    Post.find(filter).select('-content').sort({ publishedAt: -1 }).skip(skip).limit(limit),
    Post.countDocuments(filter),
    Post.distinct('category'),
  ]);
  res.json({ success: true, total, page, pages: Math.ceil(total / limit) || 1, categories, data });
});

exports.getPost = asyncHandler(async (req, res) => {
  const post = await Post.findOne({ slug: req.params.slug });
  if (!post) throw new ApiError(404, 'Article not found');
  const related = await Post.find({ _id: { $ne: post._id }, category: post.category })
    .select('-content')
    .sort({ publishedAt: -1 })
    .limit(3);
  res.json({ success: true, data: post, related });
});

exports.createPost = asyncHandler(async (req, res) => {
  requireFields(req.body, ['title', 'excerpt', 'content']);
  const post = await Post.create(req.body);
  res.status(201).json({ success: true, data: post });
});

exports.updatePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) throw new ApiError(404, 'Article not found');
  const { slug, ...rest } = req.body;
  post.set(rest);
  await post.save();
  res.json({ success: true, data: post });
});

exports.deletePost = asyncHandler(async (req, res) => {
  const post = await Post.findByIdAndDelete(req.params.id);
  if (!post) throw new ApiError(404, 'Article not found');
  res.json({ success: true, message: 'Article deleted' });
});

// ---------- Testimonials ----------
exports.getTestimonials = asyncHandler(async (req, res) => {
  const data = await Testimonial.find().sort({ createdAt: -1 });
  res.json({ success: true, data });
});

// ---------- Public stats ----------
exports.getStats = asyncHandler(async (req, res) => {
  const [properties, forSale, forRent, agents, cities, volumeAgg] = await Promise.all([
    Property.countDocuments({ status: 'active' }),
    Property.countDocuments({ status: 'active', listingType: 'sale' }),
    Property.countDocuments({ status: 'active', listingType: 'rent' }),
    Agent.countDocuments(),
    Property.distinct('address.city', { status: 'active' }),
    Property.aggregate([
      { $match: { listingType: 'sale' } },
      { $group: { _id: null, total: { $sum: '$price' } } },
    ]),
  ]);
  res.json({
    success: true,
    data: { properties, forSale, forRent, agents, cities: cities.length, portfolioValue: volumeAgg[0]?.total || 0 },
  });
});
