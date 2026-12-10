const mongoose = require('mongoose');
const Property = require('../models/Property');
const Agent = require('../models/Agent');
const ApiError = require('../utils/ApiError');
const { asyncHandler, escapeRegex, paginate } = require('../utils/helpers');

const SORTS = {
  newest: { createdAt: -1 },
  oldest: { createdAt: 1 },
  price_asc: { price: 1 },
  price_desc: { price: -1 },
  area_desc: { areaSqFt: -1 },
  popular: { views: -1 },
};

const num = (v) => (v !== undefined && v !== '' && Number.isFinite(Number(v)) ? Number(v) : undefined);

const buildFilter = (q, isAdmin) => {
  const f = {};

  if (q.status === 'all' && isAdmin) {
    // admins can see every status
  } else if (q.status && isAdmin) {
    f.status = q.status;
  } else {
    f.status = 'active';
  }

  if (q.listingType) f.listingType = q.listingType;
  if (q.propertyType) f.propertyType = { $in: String(q.propertyType).split(',') };
  if (q.city) f['address.city'] = new RegExp(`^${escapeRegex(q.city)}$`, 'i');
  if (q.state) f['address.state'] = String(q.state).toUpperCase();
  if (q.featured === 'true') f.featured = true;
  if (q.agent && mongoose.isValidObjectId(q.agent)) f.agent = q.agent;

  if (q.q) {
    const r = new RegExp(escapeRegex(q.q), 'i');
    f.$or = [
      { title: r },
      { 'address.street': r },
      { 'address.neighborhood': r },
      { 'address.city': r },
      { 'address.state': r },
      { 'address.zip': r },
    ];
  }

  const minPrice = num(q.minPrice);
  const maxPrice = num(q.maxPrice);
  if (minPrice !== undefined || maxPrice !== undefined) {
    f.price = {};
    if (minPrice !== undefined) f.price.$gte = minPrice;
    if (maxPrice !== undefined) f.price.$lte = maxPrice;
  }

  const beds = num(q.beds);
  if (beds !== undefined) f.bedrooms = { $gte: beds };
  const baths = num(q.baths);
  if (baths !== undefined) f.bathrooms = { $gte: baths };

  const minArea = num(q.minArea);
  const maxArea = num(q.maxArea);
  if (minArea !== undefined || maxArea !== undefined) {
    f.areaSqFt = {};
    if (minArea !== undefined) f.areaSqFt.$gte = minArea;
    if (maxArea !== undefined) f.areaSqFt.$lte = maxArea;
  }

  if (q.amenities) f.amenities = { $all: String(q.amenities).split(',').filter(Boolean) };

  // Radius search: ?near=lat,lng&radius=25 (miles)
  if (q.near) {
    const [lat, lng] = String(q.near).split(',').map(Number);
    if (Number.isFinite(lat) && Number.isFinite(lng)) {
      const miles = num(q.radius) || 25;
      f.location = { $geoWithin: { $centerSphere: [[lng, lat], miles / 3963.2] } };
    }
  }

  return f;
};

const withLocation = (body) => {
  const data = { ...body };
  if (data.lat !== undefined && data.lng !== undefined) {
    data.location = { type: 'Point', coordinates: [Number(data.lng), Number(data.lat)] };
  }
  delete data.lat;
  delete data.lng;
  delete data.views;
  delete data.slug;
  return data;
};

exports.getProperties = asyncHandler(async (req, res) => {
  const isAdmin = req.user?.role === 'admin';
  const filter = buildFilter(req.query, isAdmin);
  const { page, limit, skip } = paginate(req.query, { page: 1, limit: 12, max: 100 });
  const sort = SORTS[req.query.sort] || SORTS.newest;

  const [data, total] = await Promise.all([
    Property.find(filter).sort(sort).skip(skip).limit(limit).populate('agent', 'name photo phone email title'),
    Property.countDocuments(filter),
  ]);

  res.json({ success: true, count: data.length, total, page, pages: Math.ceil(total / limit) || 1, data });
});

exports.getMeta = asyncHandler(async (req, res) => {
  const active = { status: 'active' };
  const [cities, states, priceAgg] = await Promise.all([
    Property.distinct('address.city', active),
    Property.distinct('address.state', active),
    Property.aggregate([
      { $match: active },
      { $group: { _id: '$listingType', min: { $min: '$price' }, max: { $max: '$price' } } },
    ]),
  ]);
  const amenities = await Property.distinct('amenities', active);
  res.json({
    success: true,
    data: { cities: cities.sort(), states: states.sort(), amenities: amenities.sort(), priceRanges: priceAgg },
  });
});

exports.compareProperties = asyncHandler(async (req, res) => {
  const ids = String(req.query.ids || '')
    .split(',')
    .filter((id) => mongoose.isValidObjectId(id))
    .slice(0, 50);
  const data = await Property.find({ _id: { $in: ids } }).populate('agent', 'name photo phone email');
  res.json({ success: true, data });
});

exports.getProperty = asyncHandler(async (req, res) => {
  const key = req.params.idOrSlug;
  const query = mongoose.isValidObjectId(key) ? { _id: key } : { slug: key };

  const property = await Property.findOneAndUpdate(query, { $inc: { views: 1 } }, { new: true }).populate('agent');
  if (!property) throw new ApiError(404, 'Property not found');

  const similar = await Property.find({
    _id: { $ne: property._id },
    status: 'active',
    listingType: property.listingType,
    $or: [{ 'address.city': property.address.city }, { propertyType: property.propertyType }],
  })
    .limit(4)
    .populate('agent', 'name photo');

  res.json({ success: true, data: property, similar });
});

exports.createProperty = asyncHandler(async (req, res) => {
  const data = withLocation(req.body);
  if (!data.agent) {
    const agent = await Agent.findOne();
    if (agent) data.agent = agent._id;
  }
  const property = await Property.create(data);
  res.status(201).json({ success: true, data: property });
});

exports.updateProperty = asyncHandler(async (req, res) => {
  const property = await Property.findById(req.params.id);
  if (!property) throw new ApiError(404, 'Property not found');
  property.set(withLocation(req.body));
  await property.save();
  res.json({ success: true, data: property });
});

exports.deleteProperty = asyncHandler(async (req, res) => {
  const property = await Property.findByIdAndDelete(req.params.id);
  if (!property) throw new ApiError(404, 'Property not found');
  res.json({ success: true, message: 'Property deleted' });
});
