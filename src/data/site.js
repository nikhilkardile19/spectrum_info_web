export const img = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

export const company = {
  name: 'Spectrum Infrastructure',
  founded: 2002,
  tagline: 'Building public infrastructure across India since 2002',
  address: ['3rd Floor, Spectrum Building, Suyojit Lawns,', 'Kamgar Nagar, Nashik – 422007,', 'Maharashtra, India'],
  phones: ['0253-6634929', '0253-4038170'],
  emails: ['info@spectruminfrastructure.in', 'info.spectruminfrastructure@gmail.com'],
  mapEmbed:
    'https://maps.google.com/maps?q=Kamgar%20Nagar%2C%20Satpur%2C%20Nashik%20422007&z=15&output=embed',
};

export const yearsActive = new Date().getFullYear() - company.founded;

export const intro = [
  'Spectrum Infrastructure is a Nashik-based company that has been delivering public and private construction since its inception in 2002. Founded by three partners, we have grown into a trusted name in Government Contracting, Buildership, and Construction & Management Consultancy.',
  'Our work spans five states in India — hospitals, administrative buildings, tourism destinations, affordable housing, schools, temples and interiors — each delivered with a focus on quality, schedule and lasting value.',
];

export const partners = [
  { name: 'Mr. Mehul Desai', qual: 'D.C.E.' },
  { name: 'Mrs. Shital Desai', qual: 'M.A.' },
  { name: 'Mr. Amol Ghule', qual: 'B.E. Civil' },
  { name: 'Mrs. Dipali Ghule', qual: 'B.Com, DTL' },
  { name: 'Mr. Ashish Chandak', qual: 'B.E. Civil' },
  { name: 'Mrs. Dipali Chandak', qual: 'MBA Finance, M.Phil' },
];

export const personnel = [
  { name: 'Mehul Bipinchandra Desai', role: 'Director', exp: 32 },
  { name: 'Ashish Subhashchandra Chandak', role: 'Director', exp: 25 },
  { name: 'Amol Shripad Ghule', role: 'Director', exp: 25 },
];

export const registrations = [
  { title: 'PWD Maharashtra', detail: 'Civil Works — Class 1A (Unlimited)' },
  { title: 'PWD Maharashtra', detail: 'Furniture & Interior Works — Class I-1 (Unlimited)' },
  { title: 'PWD Karnataka', detail: 'Registered civil contractor' },
  { title: 'Nashik Zilla Parishad', detail: 'Registered contractor' },
  { title: 'ESIC & PF', detail: 'Registered employer' },
  { title: 'Euro School India Pvt. Ltd.', detail: 'Approved vendor' },
];

// Annual turnover, ₹ crore (from company profile)
export const turnover = [
  { year: '2018-19', value: 55.98 },
  { year: '2019-20', value: 72.46 },
  { year: '2020-21', value: 55.74 },
  { year: '2021-22', value: 70.41 },
  { year: '2022-23', value: 76.26 },
];

export const clients = [
  { name: 'Maharashtra Tourism Development Corporation', short: 'MTDC', city: 'Mumbai' },
  { name: 'Goa Tourism Development Corporation', short: 'GTDC', city: 'Panjim, Goa' },
  { name: 'Public Works Department', short: 'PWD', city: 'Maharashtra & Karnataka' },
  { name: 'Maharashtra Housing & Area Development Authority', short: 'MHADA', city: 'Maharashtra' },
  { name: 'City & Industrial Development Corporation', short: 'CIDCO', city: 'Mumbai' },
  { name: 'Maharashtra Housing Development Corporation', short: 'MHDC', city: 'Maharashtra' },
  { name: 'Savitribai Phule Pune University', short: 'SPPU', city: 'Pune' },
  { name: 'Euro School India Pvt. Ltd.', short: 'Euro School', city: 'Mumbai' },
  { name: 'Wonder Cement Ltd.', short: 'Wonder Cement', city: 'Rajasthan' },
  { name: 'Dignity Foundation Trust', short: 'Dignity', city: 'Mumbai' },
];

export const machinery = [
  { name: 'Concrete Batching Plant (SCADA, 15 cum)', qty: 2, make: 'Universal' },
  { name: 'Sand Screening cum Washing Machine', qty: 6, make: 'Universal' },
  { name: 'Tower Hoist', qty: 4, make: 'Kirloskar' },
  { name: 'Mobile Crane', qty: 3, make: 'Strong' },
  { name: 'Transit Mixer', qty: 2, make: 'Schwing Stetter' },
  { name: 'RMC Concrete Pump', qty: 3, make: 'Schwing Stetter' },
  { name: 'Earth Compactor', qty: 10, make: 'Crown' },
  { name: 'Double Beam Screed Vibrator', qty: 16, make: 'Crown' },
  { name: 'Concrete Vibrators (40/60/20 mm)', qty: 34, make: 'Crown' },
  { name: 'Plate Vibrator', qty: 6, make: 'Belaji' },
  { name: 'MS Centring Plates', qty: '6,100 sq m', make: '—' },
  { name: 'MS Centring Props', qty: 570, make: '—' },
  { name: 'Mivan Aluminium Shuttering', qty: '2,350 sq m', make: 'Hyundai Aluminium' },
  { name: 'Tractor with Trolley', qty: 4, make: 'Mahindra / Vikas' },
  { name: 'Tipper', qty: 4, make: 'Ashok Leyland' },
  { name: 'Generators (100 kVA & 62.5 kVA)', qty: 7, make: 'Powerica' },
  { name: 'Water Pumps (10 HP & 5 HP)', qty: 44, make: 'Texmo / Chandak' },
  { name: 'Water Tanker (10,000 L)', qty: 6, make: 'Chandak Machinery' },
  { name: 'Front End Loader', qty: 2, make: 'L&T' },
  { name: 'JCB Backhoe Loader', qty: 4, make: 'JCB' },
];

export const nav = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/clients', label: 'Clients' },
  { to: '/careers', label: 'Careers' },
  { to: '/contact', label: 'Contact' },
];
