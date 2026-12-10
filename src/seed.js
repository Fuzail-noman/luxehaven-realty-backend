require('dotenv').config({ quiet: true });

const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/User');
const Agent = require('./models/Agent');
const Property = require('./models/Property');
const Inquiry = require('./models/Inquiry');
const Tour = require('./models/Tour');
const { Post, Testimonial, Subscriber } = require('./models/Content');
const data = require('./data/seedData');

const wipe = async () => {
  await Promise.all([
    User.deleteMany({}), Agent.deleteMany({}), Property.deleteMany({}), Inquiry.deleteMany({}),
    Tour.deleteMany({}), Post.deleteMany({}), Testimonial.deleteMany({}), Subscriber.deleteMany({}),
  ]);
};

(async () => {
  try {
    await connectDB();
    await wipe();

    if (process.argv.includes('--destroy')) {
      console.log('All data removed.');
      return;
    }

    await User.create([
      { name: 'LuxeHaven Admin', email: 'admin@luxehaven.com', password: 'Admin@12345', role: 'admin' },
      { name: 'Demo User', email: 'demo@luxehaven.com', password: 'Demo@12345', role: 'user' },
    ]);

    const agents = await Agent.insertMany(data.agents);
    const properties = await Property.insertMany(
      data.properties.map((p, i) => ({ ...p, agent: agents[i % agents.length]._id }))
    );
    await Testimonial.insertMany(data.testimonials);
    await Post.create(data.posts.map((p, i) => ({ ...p, publishedAt: new Date(Date.now() - i * 6 * 24 * 3600 * 1000) })));

    console.log(`Seeded: ${agents.length} agents, ${properties.length} properties, ${data.posts.length} posts, ${data.testimonials.length} testimonials`);
    console.log('Admin  -> admin@luxehaven.com / Admin@12345');
    console.log('Demo   -> demo@luxehaven.com  / Demo@12345');
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
})();
