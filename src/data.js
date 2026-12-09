// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to update the page. Everything below is content.
//  Lines marked TODO need real values before going live.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  brand: 'FGIIT Fitness Academy',
  whatsapp: '', // TODO: WhatsApp number with country code, digits only, e.g. '9198XXXXXXXX'
  phone: '', // TODO: shown in the footer, e.g. '+91 98XXX XXXXX'
  address: 'FGIIT Academy, Surat', // TODO: full street address
  mapsUrl: 'https://maps.google.com/?q=FGIIT+Academy+Surat', // TODO: exact Google Maps link
  // Bookings and payments go through the FG API (Razorpay: Gomzi Consulting). Orders show in Gomzi admin > FGIIT > All Order.
  api: 'https://api.fggroup.in/public/v1/fgiit-workshop',
  links: { terms: '#', privacy: '#', refund: '#' }, // TODO: Razorpay needs these pages live
};

export const WORKSHOP = {
  slug: 'cupping',
  name: 'Cupping Therapy & Recovery Stretching',
  short: 'Cupping & Recovery',
  price: 1000,
  earlyBirdOff: 301, // early bird = ₹699
  earlyBirdDays: 10, // early bird closes this many days before the batch
  hours: 8,
  format: '1-day workshop',
  timeLabel: '9:30 AM – 5:30 PM',
  seatsTotal: 25,
  // TODO: real batch dates (YYYY-MM-DD). Update seatsTaken as people pay — urgency only shows when it is real.
  batches: [
    { id: '2027-01-10', date: '2027-01-10', seatsTaken: 0 },
    { id: '2027-02-14', date: '2027-02-14', seatsTaken: 0 },
  ],
};

export const FOUNDER = {
  name: 'Mr. Gautam Jani',
  role: 'Founder, FGIIT Fitness Academy',
  photo: './gautam-jani.jpeg',
  photoAlt: "Mr. Gautam Jani, founder of FGIIT, in a white coat with arms crossed",
  photoPos: '50% 18%', // which part of the photo stays in frame
  quote: '', // TODO: one line from Mr. Gautam Jani on why this workshop matters
  leadTrainer: '', // TODO: 'Name — experience and certifications'
  stats: [], // TODO: e.g. [{ value: '5,000+', label: 'Students trained' }]
};

export const TESTIMONIALS = []; // TODO after first batch: { quote, name, role }

export const PROBLEMS = [
  "Recovery is the service most trainers can't offer, and clients will pay extra for it.",
  'Most cupping is learned from reels. Done wrong, it bruises clients and damages trust.',
  'One structured day fixes that: theory, safety, then hours of hands-on practice.',
];

export const CUPS = [
  {
    id: 'dry',
    name: 'Dry cupping',
    line: 'Placed, held, released.',
    text: 'Cups are set on the skin and left static for a few minutes. The foundation of everything else you will learn.',
    zones: ['Upper back', 'Shoulders'],
  },
  {
    id: 'sliding',
    name: 'Sliding cupping',
    line: 'Glide along the muscle.',
    text: 'On oiled skin, the cup moves along the muscle line, a lot like a massage stroke. Great for long muscles.',
    zones: ['Quads', 'Hamstrings', 'Back'],
  },
  {
    id: 'silicone',
    name: 'Silicone cups',
    line: 'Flexible, easy to control.',
    text: 'Squeeze to set the suction. Easy to carry and clean, and ideal for smaller areas and mobile sessions.',
    zones: ['Calves', 'Forearms'],
  },
  {
    id: 'pump',
    name: 'Pump cups',
    line: 'Precise suction, every time.',
    text: 'A hand pump sets exactly how strong the suction is, so you can start light and adjust for each client.',
    zones: ['Back', 'Shoulders', 'Thighs'],
  },
];

export const OUTCOMES = [
  { t: 'Apply cupping safely', d: 'Dry, sliding, silicone and pump cups on back, shoulders, quads, hamstrings and calves.' },
  { t: 'Know who not to treat', d: 'Contraindications, hygiene, sterilising cups and client consent, done right.' },
  { t: 'Stretch with purpose', d: 'Static, dynamic and PNF stretching, plus foam rolling, practised on a partner.' },
  { t: 'Run a full session', d: 'A 20–30 minute post-workout recovery protocol you can repeat with any client.' },
  { t: 'Offer a new service', d: 'Add recovery sessions to your training packages from next week.' },
  { t: 'Take the kit home', d: 'PDF notes and a stretching chart.' },
];

export const AUDIENCE = [
  { t: 'Personal trainers', d: 'Add a paid recovery service to your packages.' },
  { t: 'Gym coaches', d: 'Help members bounce back between sessions.' },
  { t: 'Physio students', d: 'Practical, hands-on skills your syllabus skips.' },
  { t: 'Athletes', d: 'Recover faster and understand what your body needs.' },
];

// start / end in 24h "HH:MM" — drives the day dial
export const SCHEDULE = [
  { start: '09:30', end: '10:30', title: 'Recovery science & cupping theory', note: 'Muscle fatigue, DOMS, fascia, and how cupping fits in.', kind: 'theory' },
  { start: '10:30', end: '13:00', title: 'Cupping demo & partner practical', note: 'Every cup type, practised on a partner under supervision.', kind: 'practical' },
  { start: '13:00', end: '14:00', title: 'Lunch break', note: 'One hour. Lunch is not included in the fee.', kind: 'break' },
  { start: '14:00', end: '16:00', title: 'Stretching & foam rolling practical', note: 'Static, dynamic and PNF stretching, plus foam rolling.', kind: 'practical' },
  { start: '16:00', end: '17:00', title: 'Build a full client session, in pairs', note: 'Put it together into a 20–30 minute recovery protocol.', kind: 'practical' },
  { start: '17:00', end: '17:30', title: 'Q&A and certificates', note: 'Your questions answered, and your certificate in hand.', kind: 'theory' },
];

export const INCLUDES = [
  'Basic cupping kit', // TODO: confirm "included" or "add-on"
  'PDF notes and stretching chart',
  'FGIIT Certificate of Participation',
  'Access to the batch WhatsApp community',
];

// Every workshop's batches, so a combo can pick a date for each one. Keep in step with each page's WORKSHOP.batches
// and fg-api src/controllers/public/fgiit-workshop/catalog.js. Live seats come from the API when it answers.
export const WORKSHOP_DATES = {
  cupping: { short: 'Cupping & Recovery', batches: ['2027-01-10', '2027-02-14'] },
  peptide: { short: 'Peptide Science', batches: ['2027-01-17', '2027-02-21'] },
  strength: { short: 'Weightlifting & Powerlifting', batches: ['2027-01-24', '2027-02-28'] },
  nutrition: { short: 'Healthy Recipes', batches: ['2027-01-31', '2027-03-07'] },
};

export const COMBOS = [
  // { id: 'cupping-peptide', workshops: ['cupping', 'peptide'], name: 'Cupping + Peptide', includes: 'Cupping & Recovery + Peptide Science', price: 3999, was: 4998 },
  { id: 'all-4', workshops: ['cupping', 'peptide', 'strength', 'nutrition'], name: 'All 4 workshops', includes: 'Cupping · Peptide · Strength · Nutrition', price: 2499, was: 4000 },
];

export const FAQS = [
  { q: 'Do I need a physio background?', a: 'No. Basic gym or training experience is enough. We start from the fundamentals.' },
  { q: 'What should I bring and wear?', a: 'Comfortable training clothes, a water bottle and a notebook. Everything else is provided.' },
  { q: 'Is lunch included?', a: "There's a 1-hour lunch break. Lunch isn't included in the fee." },
  { q: 'What certificate will I get?', a: 'An FGIIT Certificate of Participation with a unique ID you can verify.' },
  { q: 'Can I pay in parts or as a group?', a: 'Coming as 3 or more? Choose the number of seats when you book and each seat gets 10% off automatically. One payment covers everyone.' },
  { q: 'Can I get a refund?', a: 'No. Workshop fees are non-refundable once your seat is booked.' },
  { q: 'Where is the venue? Is there parking?', a: 'FGIIT Academy, Surat. The exact address, map and parking details are sent with your ticket.' },
  { q: 'Who do I contact for questions?', a: 'Tap the WhatsApp button anywhere on this page and our team will reply.' },
];
