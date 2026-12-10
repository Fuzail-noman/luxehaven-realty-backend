const router = require('express').Router();
const { protect, optionalAuth, restrictTo } = require('../middleware/auth');

const auth = require('../controllers/auth.controller');
const property = require('../controllers/property.controller');
const agent = require('../controllers/agent.controller');
const user = require('../controllers/user.controller');
const lead = require('../controllers/lead.controller');
const content = require('../controllers/content.controller');
const admin = require('../controllers/admin.controller');

const adminOnly = [protect, restrictTo('admin')];

router.get('/health', (req, res) => res.json({ success: true, status: 'ok', time: new Date().toISOString() }));

// Auth
router.post('/auth/register', auth.register);
router.post('/auth/login', auth.login);
router.get('/auth/me', protect, auth.me);
router.put('/auth/me', protect, auth.updateMe);
router.put('/auth/password', protect, auth.changePassword);

// Properties (static paths must come before :idOrSlug)
router.get('/properties', optionalAuth, property.getProperties);
router.get('/properties/meta', property.getMeta);
router.get('/properties/compare', property.compareProperties);
router.get('/properties/:idOrSlug', property.getProperty);
router.post('/properties', adminOnly, property.createProperty);
router.put('/properties/:id', adminOnly, property.updateProperty);
router.delete('/properties/:id', adminOnly, property.deleteProperty);

// Agents
router.get('/agents', agent.getAgents);
router.get('/agents/:id', agent.getAgent);
router.post('/agents', adminOnly, agent.createAgent);
router.put('/agents/:id', adminOnly, agent.updateAgent);
router.delete('/agents/:id', adminOnly, agent.deleteAgent);

// Favorites
router.get('/users/favorites', protect, user.getFavorites);
router.post('/users/favorites/sync', protect, user.syncFavorites);
router.post('/users/favorites/:propertyId', protect, user.toggleFavorite);

// Leads
router.post('/inquiries', optionalAuth, lead.createInquiry);
router.get('/inquiries/mine', protect, lead.myInquiries);
router.post('/tours', optionalAuth, lead.createTour);
router.get('/tours/mine', protect, lead.myTours);
router.patch('/tours/:id/cancel', protect, lead.cancelTour);
router.post('/newsletter', lead.subscribe);

// Content
router.get('/blog', content.getPosts);
router.get('/blog/:slug', content.getPost);
router.post('/blog', adminOnly, content.createPost);
router.put('/blog/:id', adminOnly, content.updatePost);
router.delete('/blog/:id', adminOnly, content.deletePost);
router.get('/testimonials', content.getTestimonials);
router.get('/stats', content.getStats);

// Admin
router.get('/admin/overview', adminOnly, admin.overview);
router.get('/admin/users', adminOnly, admin.getUsers);
router.get('/admin/inquiries', adminOnly, admin.getInquiries);
router.patch('/admin/inquiries/:id', adminOnly, admin.updateInquiry);
router.delete('/admin/inquiries/:id', adminOnly, admin.deleteInquiry);
router.get('/admin/tours', adminOnly, admin.getTours);
router.patch('/admin/tours/:id', adminOnly, admin.updateTour);

module.exports = router;
