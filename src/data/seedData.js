const img = (id, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const EXTERIORS = [
  '1564013799919-ab600027ffc6', '1568605114967-8130f3a36994', '1512917774080-9991f1c4c750',
  '1600596542815-ffad4c1539a9', '1600585154340-be6161a56a0c', '1613490493576-7fde63acd811',
  '1580587771525-78b9dba3b914', '1570129477492-45c003edd2be', '1600210492486-724fe5c67fb0',
  '1605276374104-dee2a0ed3cd6', '1600047509807-ba8f99d2cdde', '1583608205776-bfd35f0d9f83',
  '1523217582562-09d0def993a6', '1518780664697-55e3ad937233', '1605146769289-440113cc3d00',
  '1592595896551-12b371d546d5',
];
const TOWERS = ['1545324418-cc1a3fa10c00', '1522708323590-d24dbb6b0267'];
const INTERIORS = [
  '1600607687939-ce8a6c25118c', '1600566753190-17f0baa2a6c3', '1502672260266-1c1ef2d93688',
  '1493809842364-78817add7ffb', '1560448204-e02f11c3d0e2', '1484154218962-a197022b5858',
  '1556912172-45b7abe8b7e1', '1600585154526-990dced4db0d', '1616594039964-ae9021a400a0',
  '1560185007-cde436f6a4d0', '1560185893-a55cbc8c57e8', '1536376072261-38c75010e6c9',
];

const AMENITIES = [
  'Infinity Pool', 'Home Theater', 'Wine Cellar', 'Smart Home System', "Chef's Kitchen", 'Fitness Studio',
  'Spa & Sauna', 'Private Elevator', 'Guest House', 'Outdoor Kitchen', 'Fire Pit', 'EV Charging',
  'Rooftop Terrace', '24/7 Concierge', 'Waterfront Access', 'Gated Entry', 'Walk-in Closets', 'Central AC',
];

const pick = (arr, count, offset) => Array.from({ length: count }, (_, i) => arr[(offset + i) % arr.length]);

const gallery = (i, kind) => {
  const first = kind === 'tower' ? TOWERS[i % TOWERS.length] : EXTERIORS[i % EXTERIORS.length];
  const second = kind === 'tower' ? EXTERIORS[(i + 3) % EXTERIORS.length] : EXTERIORS[(i + 5) % EXTERIORS.length];
  return [first, ...pick(INTERIORS, 4, i * 2), second].map((id) => img(id));
};

const avatar = (n) => `https://i.pravatar.cc/400?img=${n}`;

// ------------------------------------------------------------------ AGENTS
const agents = [
  {
    name: 'Victoria Sterling', title: 'Senior Luxury Advisor', email: 'victoria@luxehaven.com', phone: '+1 (310) 555-0142',
    photo: avatar(47), city: 'Beverly Hills', state: 'CA', experienceYears: 16, rating: 4.9, reviewsCount: 212, salesCount: 340,
    specialties: ['Estates', 'Celebrity Homes', 'Off-Market'], languages: ['English', 'French'],
    bio: 'Victoria has guided discerning buyers through Los Angeles\'s most private estates for over a decade and a half. Her network of off-market sellers gives clients access to homes that never reach the public.',
  },
  {
    name: 'Marcus Hale', title: 'Penthouse & Condo Specialist', email: 'marcus@luxehaven.com', phone: '+1 (212) 555-0178',
    photo: avatar(12), city: 'New York', state: 'NY', experienceYears: 14, rating: 4.9, reviewsCount: 188, salesCount: 295,
    specialties: ['Penthouses', 'Co-ops', 'Investment'], languages: ['English', 'Spanish'],
    bio: 'A Manhattan native, Marcus knows every building, board and view corridor in the city. He is known for calm negotiation and flawless closings on complex co-op and condo transactions.',
  },
  {
    name: 'Sofia Ramirez', title: 'Waterfront Property Expert', email: 'sofia@luxehaven.com', phone: '+1 (305) 555-0119',
    photo: avatar(32), city: 'Miami', state: 'FL', experienceYears: 11, rating: 4.8, reviewsCount: 164, salesCount: 230,
    specialties: ['Waterfront', 'Relocation', 'New Development'], languages: ['English', 'Spanish', 'Portuguese'],
    bio: 'Sofia helps families and international buyers find their place on Biscayne Bay and the Florida coast, from first showing to final key handover.',
  },
  {
    name: 'Ethan Brooks', title: 'Texas Residential Advisor', email: 'ethan@luxehaven.com', phone: '+1 (512) 555-0163',
    photo: avatar(15), city: 'Austin', state: 'TX', experienceYears: 9, rating: 4.8, reviewsCount: 131, salesCount: 176,
    specialties: ['Hill Country', 'Relocation', 'Modern Design'], languages: ['English'],
    bio: 'Ethan specializes in the fast-moving Austin, Houston and Hill Country markets, pairing data-driven pricing with a genuinely relaxed Texas client experience.',
  },
  {
    name: 'Olivia Chen', title: 'West Coast Director', email: 'olivia@luxehaven.com', phone: '+1 (415) 555-0136',
    photo: avatar(45), city: 'San Francisco', state: 'CA', experienceYears: 13, rating: 4.9, reviewsCount: 176, salesCount: 268,
    specialties: ['Victorians', 'Tech Executives', 'Seattle Condos'], languages: ['English', 'Mandarin', 'Cantonese'],
    bio: 'Olivia advises founders, executives and investors across the Bay Area and Pacific Northwest, with a sharp eye for long-term value.',
  },
  {
    name: 'Daniel Whitaker', title: 'Mountain & Resort Specialist', email: 'daniel@luxehaven.com', phone: '+1 (970) 555-0184',
    photo: avatar(59), city: 'Aspen', state: 'CO', experienceYears: 18, rating: 5.0, reviewsCount: 97, salesCount: 142,
    specialties: ['Ski-in/Ski-out', 'Chalets', 'Vineyards'], languages: ['English', 'German'],
    bio: 'From Aspen chalets to Napa vineyards, Daniel matches clients with once-in-a-generation lifestyle properties and handles every detail of ownership.',
  },
  {
    name: 'Amara Johnson', title: 'Southeast Market Lead', email: 'amara@luxehaven.com', phone: '+1 (404) 555-0197',
    photo: avatar(49), city: 'Atlanta', state: 'GA', experienceYears: 10, rating: 4.8, reviewsCount: 143, salesCount: 201,
    specialties: ['Historic Homes', 'Rentals', 'First-Time Buyers'], languages: ['English'],
    bio: 'Amara is a trusted guide across Atlanta, Charleston and Nashville, helping first-time buyers and relocating families feel at home from day one.',
  },
  {
    name: 'Jacob Reynolds', title: 'Urban Living Advisor', email: 'jacob@luxehaven.com', phone: '+1 (312) 555-0155',
    photo: avatar(68), city: 'Chicago', state: 'IL', experienceYears: 8, rating: 4.7, reviewsCount: 109, salesCount: 152,
    specialties: ['Lofts', 'Rentals', 'Townhomes'], languages: ['English', 'Polish'],
    bio: 'Jacob focuses on city living in Chicago, Boston and Denver, with a deep understanding of both rental and ownership markets.',
  },
];

// -------------------------------------------------------------- PROPERTIES
// lat/lng are exact map pins for each listing.
const raw = [
  { t: 'The Beverly Crest Estate', type: 'villa', lt: 'sale', price: 12450000, bd: 6, ba: 8, sq: 9200, lot: 38000, yr: 2021, gar: 5, st: '1450 Summit Ridge Dr', nb: 'Beverly Crest', city: 'Beverly Hills', state: 'CA', zip: '90210', lat: 34.1052, lng: -118.4147, feat: true, d: 'A hilltop sanctuary with sweeping canyon-to-ocean views, a 60-foot infinity pool and a screening room designed for Oscar season. Walls of glass dissolve the line between indoor and outdoor living.' },
  { t: 'Skyline Penthouse at Hudson Yards', type: 'penthouse', lt: 'sale', price: 8900000, bd: 4, ba: 5, sq: 4100, lot: 0, yr: 2019, gar: 2, st: '500 W 33rd St, PH 62', nb: 'Hudson Yards', city: 'New York', state: 'NY', zip: '10001', lat: 40.7537, lng: -74.0022, feat: true, d: 'Floor-to-ceiling windows frame the Hudson and the Manhattan skyline from a full-floor penthouse with a private elevator landing and a wraparound terrace.' },
  { t: 'Biscayne Bay Waterfront Villa', type: 'villa', lt: 'sale', price: 6750000, bd: 5, ba: 6, sq: 6100, lot: 21000, yr: 2020, gar: 3, st: '2210 N Bayshore Ct', nb: 'Edgewater', city: 'Miami', state: 'FL', zip: '33137', lat: 25.8014, lng: -80.1862, feat: true, d: 'One hundred feet of deepwater frontage, a private dock for a 70-foot yacht, and open-plan living that opens onto a resort-style pool deck.' },
  { t: 'Hill Country Modern Retreat', type: 'house', lt: 'sale', price: 2950000, bd: 5, ba: 5, sq: 5200, lot: 52000, yr: 2022, gar: 3, st: '8801 Bee Cave Pkwy', nb: 'Westlake Hills', city: 'Austin', state: 'TX', zip: '78746', lat: 30.2976, lng: -97.8302, feat: false, d: 'Limestone, steel and cedar come together in a contemporary retreat with panoramic Hill Country views, a resort pool and an outdoor kitchen built for entertaining.' },
  { t: 'Aspen Alpine Chalet', type: 'house', lt: 'sale', price: 9800000, bd: 6, ba: 7, sq: 7400, lot: 30000, yr: 2018, gar: 3, st: '412 Red Mountain Rd', nb: 'Red Mountain', city: 'Aspen', state: 'CO', zip: '81611', lat: 39.1918, lng: -106.8036, feat: true, d: 'A ski-in/ski-out mountain home with a double-height stone fireplace, heated driveway and a hot tub overlooking Aspen Mountain.' },
  { t: 'Malibu Oceanfront Sanctuary', type: 'house', lt: 'sale', price: 15900000, bd: 5, ba: 6, sq: 6800, lot: 24000, yr: 2017, gar: 3, st: '27120 Pacific Coast Hwy', nb: 'Carbon Beach', city: 'Malibu', state: 'CA', zip: '90265', lat: 34.0345, lng: -118.6851, feat: true, d: 'Sixty feet of sandy beachfront, floor-to-ceiling glass and a primary suite that floats above the Pacific. The definition of California coastal living.' },
  { t: 'Lakeshore Loft Residence', type: 'apartment', lt: 'rent', price: 4800, bd: 2, ba: 2, sq: 1450, lot: 0, yr: 2016, gar: 1, st: '900 N Lake Shore Dr, Unit 1804', nb: 'Streeterville', city: 'Chicago', state: 'IL', zip: '60611', lat: 41.8964, lng: -87.6169, feat: false, d: 'A sunlit corner loft with Lake Michigan views, exposed concrete ceilings, in-unit laundry and full access to the building\'s rooftop pool and fitness club.' },
  { t: 'Brooklyn Heights Brownstone', type: 'townhouse', lt: 'sale', price: 4250000, bd: 4, ba: 4, sq: 3300, lot: 1900, yr: 1899, gar: 0, st: '38 Montague Terrace', nb: 'Brooklyn Heights', city: 'Brooklyn', state: 'NY', zip: '11201', lat: 40.6954, lng: -73.9939, feat: false, d: 'A meticulously restored 1899 brownstone with original millwork, a garden-level chef\'s kitchen and a private landscaped garden steps from the Promenade.' },
  { t: 'Scottsdale Desert Oasis', type: 'house', lt: 'sale', price: 3400000, bd: 4, ba: 5, sq: 4600, lot: 43000, yr: 2020, gar: 4, st: '10250 E Troon Mountain Dr', nb: 'Troon', city: 'Scottsdale', state: 'AZ', zip: '85255', lat: 33.7283, lng: -111.8317, feat: false, d: 'Contemporary desert architecture with sunset views over the McDowell Mountains, a negative-edge pool and a casita for guests.' },
  { t: 'Seattle Waterfront Condo', type: 'condo', lt: 'sale', price: 1850000, bd: 2, ba: 2, sq: 1650, lot: 0, yr: 2018, gar: 2, st: '1521 Alaskan Way, Unit 1202', nb: 'Waterfront', city: 'Seattle', state: 'WA', zip: '98101', lat: 47.6097, lng: -122.3429, feat: false, d: 'Wake up to Elliott Bay and the Olympic Mountains from a corner residence with a chef\'s kitchen, heated floors and two secure parking spaces.' },
  { t: 'Music Row Modern Townhome', type: 'townhouse', lt: 'sale', price: 1290000, bd: 3, ba: 4, sq: 2400, lot: 2400, yr: 2023, gar: 2, st: '1105 Demonbreun St', nb: 'Music Row', city: 'Nashville', state: 'TN', zip: '37203', lat: 36.1511, lng: -86.7919, feat: false, d: 'New-construction townhome with a rooftop deck, open-concept living and a soundproofed studio room. Walk to Nashville\'s best restaurants and venues.' },
  { t: 'La Jolla Cliffside Residence', type: 'villa', lt: 'sale', price: 7200000, bd: 5, ba: 6, sq: 5600, lot: 16500, yr: 2019, gar: 3, st: '7840 Princess St', nb: 'La Jolla Shores', city: 'San Diego', state: 'CA', zip: '92037', lat: 32.8505, lng: -117.2753, feat: true, d: 'Perched above the Pacific, this Mediterranean-modern villa features ocean views from every principal room, a tiered garden and a seamless indoor-outdoor great room.' },
  { t: 'Hamptons Shingle-Style Estate', type: 'house', lt: 'sale', price: 11500000, bd: 7, ba: 8, sq: 8800, lot: 87000, yr: 2016, gar: 4, st: '85 Gin Lane', nb: 'Southampton Village', city: 'Southampton', state: 'NY', zip: '11968', lat: 40.8728, lng: -72.4012, feat: true, d: 'Classic shingle-style grandeur on two acres with a heated gunite pool, tennis court, pool house and private beach access.' },
  { t: 'Midtown Sky Residence', type: 'apartment', lt: 'rent', price: 3950, bd: 2, ba: 2, sq: 1320, lot: 0, yr: 2021, gar: 1, st: '1075 Peachtree St NE, Unit 3105', nb: 'Midtown', city: 'Atlanta', state: 'GA', zip: '30309', lat: 33.7861, lng: -84.3832, feat: false, d: 'A high-floor residence in the heart of Midtown with skyline views, designer finishes and resort amenities including a sky lounge and lap pool.' },
  { t: 'Pacific Heights Victorian', type: 'house', lt: 'sale', price: 5600000, bd: 5, ba: 4, sq: 4200, lot: 3000, yr: 1905, gar: 2, st: '2350 Broadway St', nb: 'Pacific Heights', city: 'San Francisco', state: 'CA', zip: '94115', lat: 37.7952, lng: -122.4338, feat: false, d: 'A grand 1905 Victorian blending original crown mouldings and stained glass with a modern kitchen, a library and sweeping Bay views from the top floor.' },
  { t: 'Back Bay Townhome', type: 'townhouse', lt: 'rent', price: 7500, bd: 3, ba: 3, sq: 2800, lot: 0, yr: 1890, gar: 0, st: '214 Commonwealth Ave', nb: 'Back Bay', city: 'Boston', state: 'MA', zip: '02116', lat: 42.3507, lng: -71.0773, feat: false, d: 'A classic Back Bay brownstone with soaring ceilings, a wood-burning fireplace and a private roof deck, available furnished or unfurnished.' },
  { t: 'Charleston Historic Garden Home', type: 'house', lt: 'sale', price: 2150000, bd: 4, ba: 4, sq: 3600, lot: 7800, yr: 1840, gar: 1, st: '27 Legare St', nb: 'South of Broad', city: 'Charleston', state: 'SC', zip: '29401', lat: 32.7752, lng: -79.9378, feat: false, d: 'An antebellum single house with double piazzas, heart-pine floors and a walled courtyard garden in Charleston\'s most storied district.' },
  { t: 'Cherry Creek Contemporary', type: 'house', lt: 'sale', price: 3050000, bd: 4, ba: 5, sq: 4100, lot: 7200, yr: 2022, gar: 3, st: '301 Madison St', nb: 'Cherry Creek', city: 'Denver', state: 'CO', zip: '80206', lat: 39.7188, lng: -104.9517, feat: false, d: 'Warm modern design with a glass-walled great room, rooftop terrace with mountain views, and an elevator serving all four levels.' },
  { t: 'Summerlin Desert Estate', type: 'villa', lt: 'sale', price: 4300000, bd: 5, ba: 6, sq: 6000, lot: 28000, yr: 2021, gar: 4, st: '11 Cliffside Ct', nb: 'The Ridges', city: 'Las Vegas', state: 'NV', zip: '89135', lat: 36.1642, lng: -115.3392, feat: false, d: 'A guard-gated retreat with a resort pool, sunken fire pit and golf-course views, minutes from the Strip yet a world away.' },
  { t: 'River Oaks Manor', type: 'house', lt: 'sale', price: 5100000, bd: 6, ba: 7, sq: 7000, lot: 24000, yr: 2015, gar: 4, st: '2840 Inwood Dr', nb: 'River Oaks', city: 'Houston', state: 'TX', zip: '77019', lat: 29.7527, lng: -95.4210, feat: false, d: 'Stately Georgian architecture with a double-height foyer, library, wine room and a pool terrace in Houston\'s most prestigious neighborhood.' },
  { t: 'Napa Valley Vineyard Parcel', type: 'land', lt: 'sale', price: 3900000, bd: 0, ba: 0, sq: 960000, lot: 960000, yr: null, gar: 0, st: '1990 Silverado Trail', nb: 'Stags Leap', city: 'Napa', state: 'CA', zip: '94558', lat: 38.4119, lng: -122.3300, feat: false, d: 'Twenty-two acres of prime Cabernet-suitable land with approved building envelope, established water rights and views of the Stags Leap palisades.' },
];

const properties = raw.map((p, i) => {
  const isTower = ['apartment', 'penthouse', 'condo'].includes(p.type);
  return {
    title: p.t,
    description: `${p.d}\n\nThis residence is presented exclusively by LuxeHaven Realty. Every detail has been curated for comfort, privacy and long-term value, with the finest materials and craftsmanship throughout. Schedule a private tour to experience it in person.`,
    price: p.price,
    listingType: p.lt,
    propertyType: p.type,
    status: 'active',
    bedrooms: p.bd,
    bathrooms: p.ba,
    areaSqFt: p.sq,
    lotSizeSqFt: p.lot,
    yearBuilt: p.yr || undefined,
    garage: p.gar,
    address: { street: p.st, neighborhood: p.nb, city: p.city, state: p.state, zip: p.zip, country: 'United States' },
    location: { type: 'Point', coordinates: [p.lng, p.lat] },
    images: gallery(i, isTower ? 'tower' : 'house'),
    amenities: p.type === 'land' ? ['Water Rights', 'Approved Building Envelope', 'Vineyard Views', 'Road Access'] : pick(AMENITIES, 6 + (i % 4), i * 2),
    hoaMonthly: isTower ? 650 + (i % 5) * 120 : 0,
    propertyTaxYearly: p.lt === 'sale' ? Math.round(p.price * 0.011) : 0,
    featured: p.feat,
    views: 40 + ((i * 37) % 260),
  };
});

// ---------------------------------------------------------- TESTIMONIALS
const testimonials = [
  { name: 'Rachel & Tom Whitfield', role: 'Homebuyers', location: 'Beverly Hills, CA', avatar: avatar(5), rating: 5, quote: 'Victoria found us a home we never would have discovered on our own. The process was seamless, discreet and genuinely enjoyable.' },
  { name: 'David Okafor', role: 'Investor', location: 'New York, NY', avatar: avatar(33), rating: 5, quote: 'Marcus negotiated well below asking on a penthouse everyone else assumed was out of reach. Sharp, honest, and always one step ahead.' },
  { name: 'Isabella Moretti', role: 'Seller', location: 'Miami, FL', avatar: avatar(23), rating: 5, quote: 'Sold in nine days at a record price for our street. The photography, staging and marketing were on another level.' },
  { name: 'James Patterson', role: 'Relocating Executive', location: 'Austin, TX', avatar: avatar(60), rating: 5, quote: 'Moving across the country was effortless. Ethan handled virtual tours, inspections and closing while we packed.' },
  { name: 'Priya Nair', role: 'First-Time Buyer', location: 'Seattle, WA', avatar: avatar(44), rating: 5, quote: 'I was nervous about buying my first home. The team explained every step and I never once felt rushed or pressured.' },
  { name: 'Michael & Laura Chen', role: 'Homebuyers', location: 'San Diego, CA', avatar: avatar(52), rating: 5, quote: 'From the first showing to the final signature, LuxeHaven treated our purchase like it was the most important thing in their world.' },
];

// ------------------------------------------------------------------- BLOG
const cover = (id) => img(id, 1400);
const posts = [
  {
    title: "The 2027 Homebuyer's Playbook: What First-Time Buyers Should Know",
    category: 'Buying Guide', readTime: 7, author: 'Amara Johnson', tags: ['first-time buyer', 'mortgage', 'checklist'],
    cover: cover('1560518883-ce09059eeffa'),
    excerpt: 'From pre-approval to closing day, here is a plain-English roadmap for buying your first home with confidence.',
    content: [
      'Buying your first home is one of the biggest financial decisions you will ever make, and the process can feel overwhelming. The good news is that it follows a predictable path. Understanding each step in advance removes most of the stress.',
      'Start with your finances. Check your credit report, calculate how much you can comfortably afford each month, and save for a down payment plus closing costs. A pre-approval letter from a lender tells sellers you are serious and shows you exactly what you can borrow.',
      'Next, define your priorities. Separate must-haves such as bedrooms, commute and school district from nice-to-haves like a pool or a renovated kitchen. A clear list keeps showings focused and makes decisions faster when the right home appears.',
      'Once you make an offer, expect inspections, an appraisal and a final walkthrough. Your advisor will guide you through negotiating repairs and credits so there are no surprises at the closing table.',
    ].join('\n\n'),
  },
  {
    title: 'Luxury Market Report: Where Prices Are Rising Fastest',
    category: 'Market Insights', readTime: 6, author: 'Victoria Sterling', tags: ['luxury', 'market report', 'trends'],
    cover: cover('1512917774080-9991f1c4c750'),
    excerpt: 'Coastal enclaves and mountain resort towns continue to attract high-net-worth buyers. Here is what the data says.',
    content: [
      'Luxury demand has remained resilient, driven by buyers who prioritise space, privacy and lifestyle. Waterfront communities in California and Florida, along with resort markets such as Aspen and the Hamptons, continue to see strong interest.',
      'Inventory in the top price tiers stays tight. Well-presented homes in prime locations often receive multiple offers, and off-market sales account for a meaningful share of the highest-value transactions.',
      'For sellers, pricing strategy and presentation matter more than ever. For buyers, working with an advisor who has access to private listings can make the difference between waiting and winning.',
    ].join('\n\n'),
  },
  {
    title: 'Mortgage Rates, Points and Pre-Approval: A Plain-English Guide',
    category: 'Finance', readTime: 8, author: 'Marcus Hale', tags: ['mortgage', 'rates', 'finance'],
    cover: cover('1554224155-6726b3ff858f'),
    excerpt: 'Confused by APR, discount points and rate locks? This guide explains the terms that matter when financing your home.',
    content: [
      'Your mortgage rate is the interest you pay on the loan, while the APR also includes fees and gives a fuller picture of the cost of borrowing. Always compare APRs across lenders, not just headline rates.',
      'Discount points let you pay more upfront in exchange for a lower rate. They can make sense if you plan to stay in the home for many years, but the break-even point should be calculated before you commit.',
      'A rate lock protects you from market movement between your offer and closing. Ask lenders how long the lock lasts and what it costs to extend. Use our mortgage calculator to model different scenarios before you decide.',
    ].join('\n\n'),
  },
  {
    title: 'Staging Secrets That Help Homes Sell Faster',
    category: 'Selling Tips', readTime: 5, author: 'Sofia Ramirez', tags: ['selling', 'staging', 'design'],
    cover: cover('1600607687939-ce8a6c25118c'),
    excerpt: 'Small, strategic changes can dramatically improve how buyers feel about your home. Start with these proven ideas.',
    content: [
      'Buyers decide within seconds whether a home feels right. Decluttering, neutral colours and good lighting help them picture their own life in the space rather than yours.',
      'Focus on the rooms that matter most: the living area, the kitchen and the primary suite. Remove personal items, deep clean, and arrange furniture to highlight flow and natural light.',
      'Do not overlook curb appeal. Fresh landscaping, a clean entrance and a tidy exterior set the tone before anyone steps inside.',
    ].join('\n\n'),
  },
  {
    title: 'Relocating to Austin, Nashville or Denver? A Neighborhood Primer',
    category: 'Lifestyle', readTime: 9, author: 'Ethan Brooks', tags: ['relocation', 'neighborhoods', 'lifestyle'],
    cover: cover('1449844908441-8829872d2607'),
    excerpt: 'Three of America\'s most popular relocation cities, three very different lifestyles. Find the neighborhood that fits you.',
    content: [
      'Austin blends a thriving tech scene with outdoor living. Westlake and Tarrytown offer established, tree-lined streets, while newer communities provide modern builds and amenities.',
      'Nashville is known for music, food and rapid growth. Neighborhoods such as 12 South and Germantown mix walkability with character, and nearby suburbs offer more space for families.',
      'Denver pairs a vibrant urban core with easy mountain access. Cherry Creek is polished and walkable, while Highlands and Wash Park draw buyers who want a neighborhood feel close to downtown.',
    ].join('\n\n'),
  },
  {
    title: 'Smart-Home Upgrades That Actually Add Value',
    category: 'Home Tips', readTime: 5, author: 'Olivia Chen', tags: ['smart home', 'upgrades', 'value'],
    cover: cover('1558036117-15d82a90b9b1'),
    excerpt: 'Not every gadget pays off. These technology upgrades improve daily life and appeal to modern buyers.',
    content: [
      'Smart thermostats, video doorbells and keyless entry are inexpensive upgrades that buyers now expect. They improve security and energy efficiency without major renovation.',
      'Whole-home lighting control and integrated audio add a premium feel, particularly in higher-priced homes. Choose reputable systems that are easy for the next owner to operate.',
      'Prioritise reliability over novelty. A simple, well-installed system adds more value than a complicated setup that nobody understands.',
    ].join('\n\n'),
  },
];

module.exports = { agents, properties, testimonials, posts };
