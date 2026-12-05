export const CLUB_INFO = {
  name: 'FORGEHOUSE',
  fullName: 'ForgeHouse Athletic Club',
  tagline: 'Built Under Tension. Refined Every Rep.',
  subTagline:
    'An architectural performance sanctuary pairing Olympic-grade iron, metabolic conditioning, and evidence-led coaching.',
  address: '742, 100 Feet Road, HAL 2nd Stage, Indiranagar, Bengaluru, Karnataka 560038',
  shortAddress: '742, 100 Feet Rd, Indiranagar, Bengaluru',
  phone: '+91 80 4512 8890',
  whatsappNumber: '919845088210',
  whatsappDisplay: '+91 98450 88210',
  email: 'concierge@forgehouseclub.in',
  hours: {
    weekdays: 'Mon – Sat: 5:00 AM – 11:00 PM',
    sunday: 'Sunday: 6:00 AM – 9:00 PM',
  },
  mapEmbedUrl:
    'https://www.google.com/maps?q=100+Feet+Road+Indiranagar+Bengaluru&output=embed',
  foundedYear: 2019,
};

export const HERO_METRICS = [
  { label: 'Training Floor', value: '18,500', unit: 'SQ FT' },
  { label: 'Active Athletes', value: '2,400+', unit: 'MEMBERS' },
  { label: 'Competition Racks', value: '16', unit: 'ELEIKO / ROGUE' },
  { label: 'Coach Ratio', value: '1:6', unit: 'MAX POD' },
];

export const FACILITY_HIGHLIGHTS = [
  {
    id: 'strength-bay',
    title: 'Olympic Strength Bays',
    tag: '01 / IRON DECK',
    description:
      '16 competition half-racks, calibrated kilogram steel plates, oak deadlift platforms, and custom knurled barbells up to 60 kg dumbbells.',
    specs: ['Eleiko & Rogue Bars', 'Calibrated Steel Plates', 'Force-Plate Platforms'],
    image: '/images/program-strength.jpg',
  },
  {
    id: 'turf-zone',
    title: '35m Metabolic Turf Track',
    tag: '02 / CONDITIONING',
    description:
      'Shock-absorbent AstroTurf lane built for weighted sled drives, farmer carries, plyometrics, and high-output small-group conditioning.',
    specs: ['Prowler & Tank Sleds', 'Competition Kettlebells', 'Velocity Trackers'],
    image: '/images/facility-turf.jpg',
  },
  {
    id: 'cardio-lab',
    title: 'Aerobic & VO2 Engine Deck',
    tag: '03 / ENDURANCE',
    description:
      'Self-powered curved sprint treadmills, Concept2 SkiErgs, RowErgs, and Assault AirBikes calibrated for threshold and Zone-2 telemetry.',
    specs: ['Curved Sprint Mills', 'Concept2 Erg Fleet', 'Heart-Rate Zone Sync'],
    image: '/images/program-cardio.jpg',
  },
  {
    id: 'recovery-suite',
    title: 'Mobility & Recovery Lounge',
    tag: '04 / RESTORATION',
    description:
      'Dedicated acoustic-damped yoga studio, percussion therapy stations, infrared sauna suites, and guided post-session decompression.',
    specs: ['Infrared Sauna', 'Normatec Compression', 'Heated Mobility Studio'],
    image: '/images/gallery-recovery.jpg',
  },
];

export const FITNESS_PROGRAMS = [
  {
    id: 'weight-training',
    title: 'Weight Training',
    category: 'Strength',
    intensity: 'Moderate – High',
    duration: '60 Min',
    frequency: '4–5x / Week',
    coach: 'Vikram Nair',
    image: '/images/program-weights.jpg',
    shortDescription:
      'Progressive free-weight and machine resistance training engineered for structural balance, joint resilience, and full-body strength.',
    details:
      'Structured around fundamental movement patterns—squat, hinge, push, pull, and loaded carry—with linear progression tracking so every session compounds measurable output.',
    benefits: [
      'Full technique onboarding for free weights & cables',
      'Bone density and postural alignment improvement',
      'Weekly progressive overload benchmarks',
    ],
    equipment: 'Knurled Dumbbells (2.5–60 kg), Cable Towers, Plate-Loaded Machines',
    popular: true,
  },
  {
    id: 'strength-training',
    title: 'Strength Training',
    category: 'Strength',
    intensity: 'High',
    duration: '75 Min',
    frequency: '3–4x / Week',
    coach: 'Arjun Mehta',
    image: '/images/program-strength.jpg',
    shortDescription:
      'Barbell-focused powerlifting and maximal force blocks targeting squat, bench press, deadlift, and overhead press mastery.',
    details:
      'Periodized 12-week mesocycles utilizing RPE autoregulation, bar-speed telemetry, and competition-standard pause/tempo variations for raw strength gains.',
    benefits: [
      '1RM & force-velocity profile assessment',
      'Competition rack & deadlift platform priority',
      'Video bar-path feedback with coaches',
    ],
    equipment: 'Calibrated Steel Plates, Power Racks, Competition Benches',
    popular: true,
  },
  {
    id: 'cardio-training',
    title: 'Cardio Training',
    category: 'Conditioning',
    intensity: 'Moderate – Peak',
    duration: '45 Min',
    frequency: '3–5x / Week',
    coach: 'Rhea Kapoor',
    image: '/images/program-cardio.jpg',
    shortDescription:
      'Heart-rate zone conditioning combining aerobic base intervals, curved treadmill sprints, and ergometer endurance blocks.',
    details:
      'Built to elevate VO2 max and mitochondrial efficiency without excessive joint wear, pairing steady-state Zone 2 builders with lactate-threshold intervals.',
    benefits: [
      'Live heart-rate zone display & pacing targets',
      'Boosts stamina, cardiac output, and recovery speed',
      'Zero-impact rowing and ski erg progressions',
    ],
    equipment: 'Curved Treadmills, Concept2 RowErgs & SkiErgs, AirBikes',
    popular: false,
  },
  {
    id: 'personal-training',
    title: 'Personal Training',
    category: '1-on-1 Coaching',
    intensity: 'Custom',
    duration: '60 Min',
    frequency: 'Flexible',
    coach: 'All Senior Coaches',
    image: '/images/program-personal.jpg',
    shortDescription:
      'Dedicated 1-on-1 programming tailored to your biomechanics, injury history, travel schedule, and concrete physique or athletic goals.',
    details:
      'Starts with a 45-minute functional movement screen and InBody composition scan, followed by bespoke programming, nutrition macro targets, and bi-weekly check-ins.',
    benefits: [
      'Comprehensive movement & posture diagnostic',
      'Custom training & nutrition blueprint',
      'Priority booking across all club time slots',
    ],
    equipment: 'Full Club Access + Private Assessment Bay',
    popular: true,
  },
  {
    id: 'weight-loss',
    title: 'Weight Loss Programs',
    category: 'Transformation',
    intensity: 'High Output',
    duration: '50 Min',
    frequency: '4–5x / Week',
    coach: 'Rhea Kapoor',
    image: '/images/program-weightloss.jpg',
    shortDescription:
      'Metabolic resistance circuits paired with sustainable calorie-deficit coaching to drop body fat while preserving lean muscle tissue.',
    details:
      'An 8-to-12-week metabolic transformation track combining compound supersets, battle-rope finishers, and weekly body-composition accountability.',
    benefits: [
      'Bi-weekly InBody fat & lean-mass tracking',
      'Sustainable habit & protein-target guidance',
      'High EPOC afterburn metabolic finishers',
    ],
    equipment: 'Battle Ropes, Sleds, Kettlebells, Dumbbells',
    popular: true,
  },
  {
    id: 'muscle-building',
    title: 'Muscle Building',
    category: 'Hypertrophy',
    intensity: 'High Volume',
    duration: '65 Min',
    frequency: '4–6x / Week',
    coach: 'Vikram Nair',
    image: '/images/program-hypertrophy.jpg',
    shortDescription:
      'Science-backed hypertrophy splits focused on mechanical tension, eccentric control, and targeted muscular symmetry.',
    details:
      'Push/Pull/Legs and Upper/Lower protocols optimized for 10–20 weekly working sets per muscle group, utilizing controlled eccentrics and biomechanical isolation angles.',
    benefits: [
      'Targeted hypertrophy splits for balanced aesthetics',
      'Time-under-tension & tempo coaching',
      'Deload weeks programmed automatically',
    ],
    equipment: 'Prime Plate-Loaded Stations, Specialty Bars, Dumbbells',
    popular: false,
  },
  {
    id: 'yoga-mobility',
    title: 'Yoga',
    category: 'Mind & Mobility',
    intensity: 'Low – Moderate',
    duration: '60 Min',
    frequency: '2–4x / Week',
    coach: 'Maya Lin',
    image: '/images/program-yoga.jpg',
    shortDescription:
      'Athletic Vinyasa, Ashtanga-inspired flows, and deep myofascial decompression to unlock hip, shoulder, and thoracic mobility.',
    details:
      'Designed specifically for lifters, runners, and busy professionals. Combines breathwork cadence with end-range isometric strength to bulletproof joints.',
    benefits: [
      'Improves squat depth, overhead reach & posture',
      'Lowers cortisol and accelerates CNS recovery',
      'Heated timber studio with small group sizes',
    ],
    equipment: 'Cork Mats, Yoga Blocks, Mobility Straps, Bolsters',
    popular: false,
  },
  {
    id: 'hiit-athletic',
    title: 'HIIT & Athletic Turf',
    category: 'Conditioning',
    intensity: 'Peak',
    duration: '45 Min',
    frequency: '3x / Week',
    coach: 'Rhea Kapoor',
    image: '/images/program-hiit.jpg',
    shortDescription:
      'Explosive sled pushes, medicine-ball slams, kettlebell complexes, and sprint intervals built for total-body athletic power.',
    details:
      'Team-based interval sprints on our 35-meter indoor turf. Every station scales cleanly from beginner conditioning to competitive athletic benchmarks.',
    benefits: [
      'Explosive power, agility, and core stability',
      'Coach-led pacing in pods of max 10 athletes',
      'Instant post-workout electrolyte bar access',
    ],
    equipment: 'Prowler Sleds, Plyo Boxes, Slam Balls, Kettlebells',
    popular: false,
  },
];

export const MEMBERSHIP_PLANS = [
  {
    id: 'monthly',
    name: 'Monthly Flex',
    badge: 'No Lock-In',
    duration: '1 Month',
    price: '₹3,499',
    numericPrice: 3499,
    perMonth: '₹3,499 / mo',
    savings: null,
    recommended: false,
    description:
      'Full open-floor access with zero long-term commitment. Ideal for short stays or testing the ForgeHouse ecosystem.',
    facilities: [
      'Unlimited Iron Deck & Cardio Lab access',
      'Locker rooms, rain showers & towel service',
      '1 complimentary InBody composition scan',
      '2 group Conditioning or Yoga sessions / mo',
    ],
    benefits: [
      'Month-to-month flexible renewal',
      'Free Wi-Fi & workspace lounge',
      'Digital workout log app access',
    ],
  },
  {
    id: 'quarterly',
    name: 'Quarterly Core',
    badge: 'Popular Starter',
    duration: '3 Months',
    price: '₹8,999',
    numericPrice: 8999,
    perMonth: '₹2,999 / mo',
    savings: 'Save 14%',
    recommended: false,
    description:
      'Built for a full 12-week training mesocycle with group conditioning, mobility classes, and coach check-ins included.',
    facilities: [
      'Unlimited all-hours Strength, Turf & Cardio access',
      '8 group classes / month (HIIT, Cardio, Yoga)',
      'Monthly InBody 770 body composition analysis',
      'Infrared sauna & recovery lounge access',
    ],
    benefits: [
      '1 complimentary 1-on-1 Personal Training intro',
      'Custom 12-week starter program blueprint',
      '7-day travel freeze included',
    ],
  },
  {
    id: 'half-yearly',
    name: 'Half-Yearly Pro',
    badge: 'Most Popular',
    duration: '6 Months',
    price: '₹15,999',
    numericPrice: 15999,
    perMonth: '₹2,666 / mo',
    savings: 'Save 24%',
    recommended: true,
    description:
      'Our signature performance tier combining unlimited studio classes, recovery suite privileges, and dedicated coaching.',
    facilities: [
      'Unlimited 24/7-window Strength, Turf & Cardio access',
      'Unlimited Yoga, Mobility & HIIT group sessions',
      'Unlimited Infrared Sauna & Normatec Recovery',
      'Bi-weekly InBody scan + movement screening',
    ],
    benefits: [
      '3 complimentary Personal Training sessions',
      '4 guest day passes for training partners',
      '21-day membership freeze flexibility',
      '10% off Fuel Bar & ForgeHouse apparel',
    ],
  },
  {
    id: 'annual',
    name: 'Annual Black',
    badge: 'Best Value',
    duration: '12 Months',
    price: '₹27,999',
    numericPrice: 27999,
    perMonth: '₹2,333 / mo',
    savings: 'Save 33%',
    recommended: false,
    description:
      'All-inclusive flagship membership for dedicated athletes seeking year-round transformation, recovery, and concierge coaching.',
    facilities: [
      'All-access Iron Deck, Turf, Cardio & Yoga Studio',
      'Unlimited Group Classes + Priority Waitlist',
      'Full Recovery Lounge (Sauna + Compression)',
      'Dedicated private locker & laundry service',
    ],
    benefits: [
      '6 Personal Training & Biomechanics sessions',
      'Quarterly blood-biomarker & nutrition review',
      '12 guest passes & 45-day travel pause',
      '15% off Fuel Bar & Recovery Add-ons',
    ],
  },
];

export const TRAINERS = [
  {
    id: 'arjun-mehta',
    name: 'Arjun Mehta',
    role: 'Head Strength & Powerlifting Coach',
    experience: '9+ Years',
    specializations: ['Strength Training', 'Barbell Biomechanics', 'Powerlifting'],
    certifications: 'CSCS (NSCA), IPF Level 2 Coach',
    image: '/images/trainer-1.jpg',
    bio: 'Former national-level powerlifter specializing in raw barbell mechanics, squat/deadlift efficiency, and injury-proof strength periodization for beginners through competitive lifters.',
  },
  {
    id: 'rhea-kapoor',
    name: 'Rhea Kapoor',
    role: 'Metabolic Conditioning & Fat Loss Lead',
    experience: '7+ Years',
    specializations: ['Weight Loss', 'HIIT & Turf', 'Cardio Endurance'],
    certifications: 'ACE CPT, Precision Nutrition L2',
    image: '/images/trainer-2.jpg',
    bio: 'Designs high-energy conditioning systems and sustainable nutrition frameworks that help busy professionals shed stubborn fat and build durable athletic stamina.',
  },
  {
    id: 'vikram-nair',
    name: 'Vikram Nair',
    role: 'Hypertrophy & Weight Training Specialist',
    experience: '10+ Years',
    specializations: ['Muscle Building', 'Weight Training', 'Physique Recomp'],
    certifications: 'NASM-PES, K11 Master Trainer',
    image: '/images/trainer-3.jpg',
    bio: 'Combines biomechanical exercise selection with disciplined tempo progression to help members build lean, balanced muscle mass without joint burnout.',
  },
  {
    id: 'maya-lin',
    name: 'Maya Lin',
    role: 'Yoga, Mobility & Sports Recovery Coach',
    experience: '8+ Years',
    specializations: ['Yoga Flow', 'Joint Mobility', 'Breath & Recovery'],
    certifications: 'E-RYT 500, FRCms Mobility Specialist',
    image: '/images/trainer-4.jpg',
    bio: 'Bridges traditional Ashtanga-Vinyasa discipline with modern Functional Range Conditioning to restore range of motion, spinal health, and nervous-system calm.',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Main Iron & Power Rack Floor',
    category: 'Interior & Equipment',
    caption: '16 competition lifting stations anchored on shock-absorbing oak and rubber platforms.',
    image: '/images/hero-gym.jpg',
  },
  {
    id: 'gal-2',
    title: 'Calibrated Steel & Dumbbell Bay',
    category: 'Interior & Equipment',
    caption: 'Precision-knurled dumbbells up to 60 kg lined across our primary weight floor.',
    image: '/images/program-weights.jpg',
  },
  {
    id: 'gal-3',
    title: 'Barbell Chalk & Grip Prep',
    category: 'Workout & Training',
    caption: 'Evening deadlift and heavy pull block inside the Olympic strength zone.',
    image: '/images/program-strength.jpg',
  },
  {
    id: 'gal-4',
    title: 'Conditioning & Curved Treadmills',
    category: 'Interior & Equipment',
    caption: 'Self-powered sprint mills and Concept2 ergometers calibrated for metabolic output.',
    image: '/images/program-cardio.jpg',
  },
  {
    id: 'gal-5',
    title: '1-on-1 Precision Coaching',
    category: 'Trainers & Members',
    caption: 'Live form cues and tempo accountability during a private coaching block.',
    image: '/images/program-personal.jpg',
  },
  {
    id: 'gal-6',
    title: 'Battle Rope Conditioning Finisher',
    category: 'Workout & Training',
    caption: 'High-output metabolic conditioning sets on the main conditioning deck.',
    image: '/images/program-weightloss.jpg',
  },
  {
    id: 'gal-7',
    title: 'Turf & Functional Rig Zone',
    category: 'Interior & Equipment',
    caption: 'Open turf corridor equipped for sled pushes, carries, and athletic agility drills.',
    image: '/images/facility-turf.jpg',
  },
  {
    id: 'gal-8',
    title: 'Hypertrophy & Upper-Body Focus',
    category: 'Workout & Training',
    caption: 'Controlled eccentric work targeting shoulder and arm hypertrophy.',
    image: '/images/program-hypertrophy.jpg',
  },
  {
    id: 'gal-9',
    title: 'Mindful Flow & Mobility Studio',
    category: 'Recovery & Mobility',
    caption: 'Heated acoustic yoga studio dedicated to breathwork, flexibility, and joint longevity.',
    image: '/images/program-yoga.jpg',
  },
  {
    id: 'gal-10',
    title: 'Small-Group Turf Pods',
    category: 'Trainers & Members',
    caption: 'Coach-led 10-person athletic pods driving consistency and community energy.',
    image: '/images/gallery-community.jpg',
  },
  {
    id: 'gal-11',
    title: 'Barbell Lockout & Heavy Singles',
    category: 'Workout & Training',
    caption: 'Saturday strength club athletes hitting weekly benchmark pulls.',
    image: '/images/gallery-barbell.jpg',
  },
  {
    id: 'gal-12',
    title: 'Post-Session Decompression',
    category: 'Recovery & Mobility',
    caption: 'Guided stretching and core stabilization after heavy compound training.',
    image: '/images/gallery-recovery.jpg',
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Karthik Subramanian',
    role: 'Product Architect • Half-Yearly Pro Member',
    quote:
      'Every other gym felt crowded and chaotic. At ForgeHouse I never wait for a squat rack, the coaches actually watch bar speed, and I dropped 9 kg while adding 35 kg to my deadlift in five months.',
    metric: '+35 kg Deadlift • -9 kg Fat',
  },
  {
    id: 't2',
    name: 'Ananya Deshmukh',
    role: 'Founder & Marathoner • Annual Black Member',
    quote:
      'Pairing Rhea’s turf conditioning with Maya’s mobility yoga cut 14 minutes off my half-marathon time without a single knee flare-up. The recovery sauna after Saturday long runs is unbeatable.',
    metric: '14 min Marathon PR',
  },
  {
    id: 't3',
    name: 'Siddharth Rao',
    role: 'Investment Analyst • Quarterly Core Member',
    quote:
      'Clean architectural space, great music volume, zero pushy sales vibes. Starting 1-on-1 coaching with Vikram completely fixed my shoulder impingement and got me training pain-free.',
    metric: 'Pain-Free Overhead Press',
  },
];

export const ABOUT_MILESTONES = [
  {
    year: '2019',
    title: 'The First Foundry',
    description:
      'Opened as a 6,000 sq ft strength-only warehouse in Indiranagar with 6 racks and a mission to replace gimmicks with real coaching.',
  },
  {
    year: '2021',
    title: 'Conditioning & Turf Expansion',
    description:
      'Added our 35-meter metabolic sprint turf, Concept2 ergometer fleet, and launched structured fat-loss & athletic conditioning tracks.',
  },
  {
    year: '2023',
    title: 'Recovery & Yoga Sanctuary',
    description:
      'Built the timber-lined heated yoga studio, infrared sauna suites, and InBody 770 diagnostics lab to close the train-and-recover loop.',
  },
  {
    year: '2026',
    title: '18,500 Sq Ft Flagship Club',
    description:
      'Today ForgeHouse serves 2,400+ dedicated members with 16 competition racks, a 14-coach roster, and a 96% annual member retention rate.',
  },
];

export const REASONS_TO_CHOOSE = [
  {
    title: 'Zero Rack Bottlenecks',
    description: '16 competition power racks and capped peak-hour capacity mean you train on your schedule—not waiting in line.',
  },
  {
    title: 'Evidence-Led Coaching',
    description: 'Every coach holds accredited strength, nutrition, or mobility credentials and tracks real biomechanical progress.',
  },
  {
    title: 'Train & Recover Under One Roof',
    description: 'Move seamlessly from heavy compound lifts to turf conditioning, heated yoga, and infrared sauna recovery.',
  },
  {
    title: 'Hospitality-Grade Hygiene',
    description: 'Medical-grade air filtration, hourly equipment sanitization, chilled eucalyptus towels, and private rain showers.',
  },
];
