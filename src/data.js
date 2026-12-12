// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to update the page. Everything below is content.
//  Lines marked TODO need real values before going live.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  brand: 'FGIIT Fitness Academy',
  whatsapp: '', // TODO: WhatsApp number with country code, digits only, e.g. '9198XXXXXXXX'
  phone: '', // TODO: shown in the footer, e.g. '+91 98XXX XXXXX'
  address: 'M-11 & M-12, 2nd Floor, Safal Square, Opp. Prime Shoppers, Vesu, Rundh, Surat, Gujarat – 395007',
  shortAddress: 'Safal Square, Vesu, Surat',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=M-11+%26+M-12%2C+2nd+Floor%2C+Safal+Square%2C+Opp.+Prime+Shoppers%2C+Vesu%2C+Rundh%2C+Surat%2C+Gujarat+395007',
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
  // Dates and paid-seat availability are loaded from the API's admin-managed schedule.
};

export const FACULTY = {
  name: 'Dr. Khemiyann R. Dalia',
  role: 'Faculty, FGIIT Academy',
  bio: 'Learn cupping and recovery stretching with Dr. Khemiyann through demonstrations, guided practice and time for your questions. Small groups keep the day focused on learning together.',
  photo: './workshop/dr-khemiyann-dalia.webp',
  photoAlt: 'Dr. Khemiyann R. Dalia wearing glasses and a blue checked shirt, with arms crossed',
  photoPos: '50% 50%',
};

// Photos from cupping and recovery demonstrations.
export const GALLERY = [
  { src: './workshop/cupping-practical.png', alt: 'A practitioner using a hand pump to apply cupping cups to a participant’s back', caption: 'Cupping demonstration', width: 1089, height: 1444 },
  { src: './workshop/leg-scraping-practical.png', alt: 'A practitioner demonstrating a metal scraping tool on a participant’s leg', caption: 'Leg scraping demonstration', width: 1448, height: 1086 },
  { src: './workshop/back-scraping-practical.png', alt: 'A practitioner demonstrating a metal scraping tool on a participant’s back', caption: 'Back scraping demonstration', width: 1448, height: 1086 },
  { src: './workshop/dry-needling-practical.png', alt: 'A practitioner wearing gloves demonstrating needling on a participant’s thigh', caption: 'Needling demonstration', width: 1448, height: 1086 },
  { src: './workshop/ultrasound-practical.png', alt: 'A practitioner demonstrating an ultrasound probe on a participant’s knee', caption: 'Ultrasound demonstration', width: 1448, height: 1086 },
];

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
    id: 'wet',
    name: 'Wet cupping',
    line: 'A distinct cupping technique.',
    text: 'A faculty-led introduction to how wet cupping differs from dry cupping, with a focus on hygiene, safety and professional scope.',
    zones: ['Technique overview', 'Hygiene & safety'],
  },
  {
    id: 'bamboo',
    name: 'Bamboo cupping',
    line: 'Traditional material. Different feel.',
    text: 'Explore bamboo cups as a traditional cupping tool and understand how their material and handling differ from glass and silicone.',
    zones: ['Traditional cups', 'Tools & handling'],
  },
  {
    id: 'needle',
    name: 'Needle cupping',
    line: 'Understand the specialist approach.',
    text: 'An introduction to cupping used alongside acupuncture, including how it differs from other techniques and where specialist training is needed.',
    zones: ['Technique overview', 'Professional scope'],
  },
];

export const OUTCOMES = [
  { t: 'Understand the cupping techniques', d: 'Dry, wet, bamboo and needle cupping, plus guided dry-cupping practice and an introduction to silicone and pump cups.' },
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
  { start: '10:30', end: '13:00', title: 'Cupping demo & partner practical', note: 'An overview of the cupping techniques, followed by supervised dry-cupping partner practice.', kind: 'practical' },
  { start: '13:00', end: '14:00', title: 'Lunch together', note: 'Lunch is provided and included in your fee. Take a break and get to know your fellow participants.', kind: 'break' },
  { start: '14:00', end: '16:00', title: 'Stretching & foam rolling practical', note: 'Static, dynamic and PNF stretching, plus foam rolling.', kind: 'practical' },
  { start: '16:00', end: '17:00', title: 'Build a full client session, in pairs', note: 'Put it together into a 20–30 minute recovery protocol.', kind: 'practical' },
  { start: '17:00', end: '17:30', title: 'Q&A and certificates', note: 'Your questions answered, and your certificate in hand.', kind: 'theory' },
];

export const INCLUDES = [
  'Basic cupping kit', // TODO: confirm "included" or "add-on"
  'PDF notes and stretching chart',
  'FGIIT Certificate of Participation',
  'Access to the batch WhatsApp community',
  'Lunch with the faculty and participants',
];

// Display metadata only. Booking dates come exclusively from the API.
export const WORKSHOP_DATES = {
  cupping: { short: WORKSHOP.short, name: WORKSHOP.name, description: 'Cupping techniques, recovery stretching and a full client session.', duration: '8 hours' },
  peptide: { short: 'Peptide Science', name: 'Peptide & Anabolic Science', description: 'An educational introduction to peptide science, research and responsible practice.', duration: '4 hours' },
  strength: { short: 'Weightlifting & Powerlifting', name: 'Weightlifting & Powerlifting', description: 'Lifting technique, coached practicals and strength programming.', duration: '8 hours' },
  nutrition: { short: 'Healthy Recipes', name: 'Healthy & Weight Loss Recipes', description: 'Practical recipe sessions, meal planning and everyday nutrition.', duration: '8 hours' },
};

export const COMBOS = [
  // { id: 'cupping-peptide', workshops: ['cupping', 'peptide'], name: 'Cupping + Peptide', includes: 'Cupping & Recovery + Peptide Science', price: 3999, was: 4998 },
  { id: 'all-4', workshops: ['cupping', 'peptide', 'strength', 'nutrition'], name: 'All 4 workshops', includes: 'Cupping · Peptide · Strength · Nutrition', price: 2499, was: 4000 },
];

export const FAQS = [
  { q: 'Do I need a physio background?', a: 'No. Basic gym or training experience is enough. We start from the fundamentals.' },
  { q: 'What should I bring and wear?', a: 'Comfortable training clothes, a water bottle and a notebook. Everything else is provided.' },
  { q: 'Is lunch included?', a: 'Yes. Lunch is provided and included in your workshop fee. We break from 1:00 PM to 2:00 PM so you can eat together, meet the faculty and connect with the other participants.' },
  { q: 'Can I choose a later workshop date?', a: 'Yes. Choose from the available workshop dates when you register. New dates appear as soon as they are announced. For the all-four package, choose a date for each workshop.' },
  { q: 'What certificate will I get?', a: 'An FGIIT Certificate of Participation with a unique ID you can verify.' },
  { q: 'Can I pay in parts or as a group?', a: 'Coming as 3 or more? Choose the number of seats when you book and each seat gets 10% off automatically. One payment covers everyone.' },
  { q: 'Can I get a refund?', a: 'No. Workshop fees are non-refundable once your seat is booked.' },
  { q: 'Where is the venue? Is there parking?', a: 'M-11 & M-12, 2nd Floor, Safal Square, Opp. Prime Shoppers, Vesu, Rundh, Surat, Gujarat – 395007. Map and parking details are sent with your ticket.' },
  { q: 'Who do I contact for questions?', a: 'Tap the WhatsApp button anywhere on this page and our team will reply.' },
];
