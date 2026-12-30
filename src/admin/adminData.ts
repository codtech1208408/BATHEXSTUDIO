export type AdminModuleId =
  | 'dashboard'
  | 'orders'
  | 'projects'
  | 'products'
  | 'categories'
  | 'packages'
  | 'services'
  | 'customers'
  | 'enquiries'
  | 'staff'
  | 'inventory'
  | 'payments'
  | 'quotations'
  | 'offers'
  | 'gallery'
  | 'testimonials'
  | 'support'
  | 'notifications'
  | 'website-content'
  | 'reports'
  | 'locations'
  | 'settings';

export type ProjectStatus =
  | 'New Project'
  | 'Site Inspection'
  | 'Planning'
  | 'Quotation Sent'
  | 'Approved'
  | 'Material Procurement'
  | 'Work in Progress'
  | 'Quality Check'
  | 'Completed'
  | 'On Hold'
  | 'Cancelled';

export const ALL_PROJECT_STATUSES: ProjectStatus[] = [
  'New Project',
  'Site Inspection',
  'Planning',
  'Quotation Sent',
  'Approved',
  'Material Procurement',
  'Work in Progress',
  'Quality Check',
  'Completed',
  'On Hold',
  'Cancelled',
];

export interface AdminOrder {
  id: string;
  customer: string;
  phone: string;
  email: string;
  type: 'Products' | 'Package';
  itemSummary: string;
  amount: number;
  paymentStatus: 'Paid' | 'Partial' | 'Pending' | 'Refunded';
  status: 'Delivered' | 'In Progress' | 'Confirmed' | 'Pending' | 'Cancelled';
  assignedStaff: string;
  date: string;
  address: string;
}

export interface AdminProject {
  id: string;
  title: string;
  customer: string;
  phone: string;
  location: string;
  budget: number;
  paidAmount?: number;
  quotationId: string;
  startDate: string;
  completionDate: string;
  assignedStaff: string[];
  progress: number;
  status: ProjectStatus;
  image: string;
  beforeImage: string;
  afterImage: string;
  progressImages: string[];
  packageUsed: string;
}

export interface AdminProduct {
  id: string;
  sku: string;
  name: string;
  category: string;
  subcategory: string;
  regularPrice: number;
  offerPrice: number;
  discountPercent: number;
  stock: number;
  featured: boolean;
  active: boolean;
  image: string;
  description: string;
  specs: string;
}

export interface AdminCategory {
  id: string;
  name: string;
  subcategories: string[];
  productCount: number;
  image: string;
  active: boolean;
}

export interface AdminPackage {
  id: string;
  name: string;
  price: number;
  discountPrice: number;
  duration: string;
  description: string;
  inclusions: string[];
  installationDetails: string;
  featured: boolean;
  available: boolean;
  image: string;
}

export interface AdminCustomPackageReq {
  id: string;
  customer: string;
  areaSqFt: number;
  budget: number;
  requirements: string;
  status: 'Pending Review' | 'Quoted' | 'Approved';
  date: string;
}

export interface AdminService {
  id: string;
  name: string;
  category: string;
  duration: string;
  startingPrice: number;
  image: string;
  active: boolean;
  description: string;
}

export interface AdminCustomer {
  id: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  totalOrders: number;
  totalProjects: number;
  totalSpent: number;
  lastActive: string;
  notes: string;
  orderHistory: string[];
  projectHistory: string[];
  paymentHistory: string[];
  enquiryHistory: string[];
}

export interface AdminEnquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  type: 'Website Enquiry' | 'Product Enquiry' | 'Package Enquiry' | 'Bathroom Renovation' | 'Site Inspection';
  subject: string;
  budget: string;
  location: string;
  assignedTo: string;
  followUpDate: string;
  notes: string;
  timeAgo: string;
  status: 'New' | 'Follow-up' | 'Contacted' | 'Converted' | 'Closed';
}

export interface AdminStaffMember {
  id: string;
  name: string;
  role: string;
  department: 'Field Operations' | 'Design & Planning' | 'Sales & Consultation' | 'Quality & Support';
  phone: string;
  email: string;
  assignedProjects: number;
  completedTasks: number;
  rating: number;
  active: boolean;
  permissions: string[];
}

export interface AdminInventoryItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  currentStock: number;
  minThreshold: number;
  unit: string;
  supplier: string;
  lastRestocked: string;
}

export interface AdminSupplier {
  id: string;
  name: string;
  contactPerson: string;
  phone: string;
  city: string;
  category: string;
  activeOrders: number;
}

export interface AdminPayment {
  id: string;
  orderOrProjectId: string;
  customer: string;
  amount: number;
  type: 'Full Payment' | 'Advance' | 'Partial' | 'Refund';
  method: 'UPI' | 'Card' | 'Bank Transfer' | 'Cash';
  status: 'Received' | 'Pending' | 'Refunded';
  date: string;
}

export interface AdminQuotation {
  id: string;
  customer: string;
  projectTitle: string;
  materialCharge: number;
  labourCharge: number;
  discount: number;
  taxPercent: number;
  total: number;
  status: 'Draft' | 'Sent' | 'Approved' | 'Invoiced';
  date: string;
}

export interface AdminOffer {
  id: string;
  code: string;
  title: string;
  discountLabel: string;
  minOrder: number;
  validTill: string;
  usageCount: number;
  active: boolean;
}

export interface AdminGalleryItem {
  id: string;
  title: string;
  location: string;
  category: 'Renovation' | 'New Construction' | 'Remodelling' | 'Luxury';
  image: string;
  beforeImage: string;
  featured: boolean;
}

export interface AdminTestimonial {
  id: string;
  customer: string;
  location: string;
  rating: number;
  comment: string;
  project: string;
  status: 'Published' | 'Pending' | 'Hidden';
  date: string;
}

export interface AdminSupportTicket {
  id: string;
  customer: string;
  subject: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Open' | 'In Progress' | 'Resolved';
  createdAt: string;
  lastMessage: string;
}

export interface AdminNotification {
  id: string;
  title: string;
  channel: 'WhatsApp' | 'SMS' | 'Email' | 'Push';
  audience: string;
  sentAt: string;
  status: 'Delivered' | 'Scheduled';
}

export interface AdminLocation {
  id: string;
  city: string;
  zones: string;
  pincodes: string;
  inspectionFee: number;
  activeProjects: number;
  active: boolean;
}

export const REVENUE_CHART_SERIES = {
  Monthly: [
    { label: 'Jul', revenue: 9.2, orders: 145, displayRev: '₹9,20,000' },
    { label: 'Aug', revenue: 13.8, orders: 198, displayRev: '₹13,80,000' },
    { label: 'Sep', revenue: 14.5, orders: 210, displayRev: '₹14,50,000' },
    { label: 'Oct', revenue: 19.6, orders: 265, displayRev: '₹19,60,000' },
    { label: 'Nov', revenue: 21.4, orders: 292, displayRev: '₹21,40,000' },
    { label: 'Dec', revenue: 28.75, orders: 346, displayRev: '₹28,75,000' },
  ],
  Quarterly: [
    { label: 'Q1', revenue: 22.0, orders: 310, displayRev: '₹22,00,000' },
    { label: 'Q2', revenue: 26.5, orders: 380, displayRev: '₹26,50,000' },
    { label: 'Q3', revenue: 37.5, orders: 553, displayRev: '₹37,50,000' },
    { label: 'Q4', revenue: 69.75, orders: 903, displayRev: '₹69,75,000' },
  ],
  Yearly: [
    { label: '2023', revenue: 18.4, orders: 240, displayRev: '₹18,40,000' },
    { label: '2024', revenue: 27.2, orders: 360, displayRev: '₹27,20,000' },
    { label: '2025', revenue: 33.8, orders: 495, displayRev: '₹33,80,000' },
    { label: '2026', revenue: 39.5, orders: 642, displayRev: '₹39,50,000' },
  ],
};

export const PROJECT_DONUT_DATA = [
  { label: 'Completed', count: 48, percent: '38.7%', color: '#22C55E' },
  { label: 'In Progress', count: 36, percent: '29.0%', color: '#3B82F6' },
  { label: 'Planning', count: 18, percent: '14.5%', color: '#FACC15' },
  { label: 'Quotation Sent', count: 12, percent: '9.7%', color: '#8B5CF6' },
  { label: 'On Hold', count: 10, percent: '8.1%', color: '#EF4444' },
];

export const INITIAL_ADMIN_ORDERS: AdminOrder[] = [
  {
    id: '#ORD-1246',
    customer: 'Kavya Reddy',
    phone: '+91 98480 11223',
    email: 'kavya.reddy@example.com',
    type: 'Products',
    itemSummary: 'Counter Top Basin, Brushed Gold Mixer',
    amount: 42500,
    paymentStatus: 'Paid',
    status: 'Delivered',
    assignedStaff: 'Rajesh Kumar',
    date: '27 Dec 2026',
    address: 'Plot 14, Jubilee Hills, Hyderabad',
  },
  {
    id: '#ORD-1245',
    customer: 'Rahul Verma',
    phone: '+91 98490 33445',
    email: 'rahul.verma@example.com',
    type: 'Package',
    itemSummary: 'Bathex Premium Renovation (8x6 ft)',
    amount: 175000,
    paymentStatus: 'Partial',
    status: 'In Progress',
    assignedStaff: 'Suresh Nair',
    date: '26 Dec 2026',
    address: 'Flat 802, My Home Bhooja, Hyderabad',
  },
  {
    id: '#ORD-1244',
    customer: 'Sneha Rao',
    phone: '+91 99123 44556',
    email: 'sneha.rao@example.com',
    type: 'Products',
    itemSummary: 'Wall Hung WC + Concealed Cistern',
    amount: 28900,
    paymentStatus: 'Paid',
    status: 'Confirmed',
    assignedStaff: 'Vikram Patel',
    date: '25 Dec 2026',
    address: '12th Main, Indiranagar, Bengaluru',
  },
  {
    id: '#ORD-1243',
    customer: 'Arjun Kumar',
    phone: '+91 97011 22334',
    email: 'arjun.k@example.com',
    type: 'Package',
    itemSummary: 'Bathex Suite Luxury Makeover',
    amount: 225000,
    paymentStatus: 'Partial',
    status: 'In Progress',
    assignedStaff: 'Rajesh Kumar',
    date: '24 Dec 2026',
    address: 'Villa 22, Banjara Hills, Hyderabad',
  },
  {
    id: '#ORD-1242',
    customer: 'Meera Iyer',
    phone: '+91 98450 77889',
    email: 'meera.iyer@example.com',
    type: 'Products',
    itemSummary: 'Thermostatic Rain Shower + LED Mirror',
    amount: 36750,
    paymentStatus: 'Paid',
    status: 'Delivered',
    assignedStaff: 'Ananya Sharma',
    date: '22 Dec 2026',
    address: '4th Block, Koramangala, Bengaluru',
  },
  {
    id: '#ORD-1241',
    customer: 'Karthik Menon',
    phone: '+91 99887 66554',
    email: 'karthik.m@example.com',
    type: 'Package',
    itemSummary: 'Bathex Essential Renovation',
    amount: 149000,
    paymentStatus: 'Pending',
    status: 'Pending',
    assignedStaff: 'Suresh Nair',
    date: '20 Dec 2026',
    address: 'Gachibowli, Hyderabad',
  },
];

export const INITIAL_ADMIN_PROJECTS: AdminProject[] = [
  {
    id: 'PRJ-1045',
    title: 'Luxury Bathroom Renovation',
    customer: 'Arjun Kumar',
    phone: '+91 97011 22334',
    location: 'Hitech City, Hyderabad',
    budget: 249000,
    paidAmount: 150000,
    quotationId: 'QT-2026-089',
    startDate: '12 Dec 2026',
    completionDate: '30 Dec 2026',
    assignedStaff: ['Rajesh Kumar', 'Suresh Nair'],
    progress: 78,
    status: 'Work in Progress',
    image: '/images/pkg-suite.png',
    beforeImage: '/images/gallery-3-before.png',
    afterImage: '/images/gallery-4-after.png',
    progressImages: ['/images/gallery-4-after.png', '/images/pkg-suite.png'],
    packageUsed: 'Bathex Suite',
  },
  {
    id: 'PRJ-1044',
    title: 'Modern Bathroom Makeover',
    customer: 'Kavya Reddy',
    phone: '+91 98480 11223',
    location: 'Gachibowli, Hyderabad',
    budget: 185000,
    paidAmount: 185000,
    quotationId: 'QT-2026-084',
    startDate: '01 Dec 2026',
    completionDate: '22 Dec 2026',
    assignedStaff: ['Vikram Patel'],
    progress: 100,
    status: 'Completed',
    image: '/images/pkg-premium.png',
    beforeImage: '/images/gallery-5-before.png',
    afterImage: '/images/gallery-6-after.png',
    progressImages: ['/images/pkg-premium.png'],
    packageUsed: 'Bathex Premium',
  },
  {
    id: 'PRJ-1043',
    title: 'Premium Bath Setup',
    customer: 'Rahul Verma',
    phone: '+91 98490 33445',
    location: 'Madhapur, Hyderabad',
    budget: 162000,
    paidAmount: 75000,
    quotationId: 'QT-2026-091',
    startDate: '20 Dec 2026',
    completionDate: '10 Jan 2027',
    assignedStaff: ['Ananya Sharma'],
    progress: 45,
    status: 'Planning',
    image: '/images/pkg-classic.png',
    beforeImage: '/images/gallery-3-before.png',
    afterImage: '/images/pkg-classic.png',
    progressImages: ['/images/pkg-classic.png'],
    packageUsed: 'Bathex Essential',
  },
  {
    id: 'PRJ-1042',
    title: 'Master Suite Spa Remodel',
    customer: 'Meera Iyer',
    phone: '+91 98450 77889',
    location: 'Indiranagar, Bengaluru',
    budget: 399000,
    paidAmount: 120000,
    quotationId: 'QT-2026-079',
    startDate: '18 Dec 2026',
    completionDate: '14 Jan 2027',
    assignedStaff: ['Rajesh Kumar'],
    progress: 30,
    status: 'Material Procurement',
    image: '/images/gallery-2-after.png',
    beforeImage: '/images/gallery-5-before.png',
    afterImage: '/images/gallery-2-after.png',
    progressImages: ['/images/gallery-2-after.png'],
    packageUsed: 'Bathex Suite',
  },
  {
    id: 'PRJ-1041',
    title: 'Guest Bath Upgrade',
    customer: 'Sneha Rao',
    phone: '+91 99123 44556',
    location: 'Kondapur, Hyderabad',
    budget: 118000,
    paidAmount: 25000,
    quotationId: 'QT-2026-075',
    startDate: '15 Dec 2026',
    completionDate: '05 Jan 2027',
    assignedStaff: ['Suresh Nair'],
    progress: 15,
    status: 'On Hold',
    image: '/images/gallery-5-after.png',
    beforeImage: '/images/gallery-3-before.png',
    afterImage: '/images/gallery-5-after.png',
    progressImages: [],
    packageUsed: 'Bathex Essential',
  },
];

export const INITIAL_ADMIN_PRODUCTS: AdminProduct[] = [
  {
    id: 'PRD-01',
    sku: 'BTX-BSN-101',
    name: 'Counter Top Basin',
    category: 'Washbasins & Vanities',
    subcategory: 'Table Top Basins',
    regularPrice: 9500,
    offerPrice: 7500,
    discountPercent: 21,
    stock: 42,
    featured: true,
    active: true,
    image: '/images/prod-basin.png',
    description: 'Thin-rim matte ceramic counter top basin with stain-resistant glaze.',
    specs: '450x450x135 mm • Vitreous China',
  },
  {
    id: 'PRD-02',
    sku: 'BTX-SHW-204',
    name: 'Rain Shower Set',
    category: 'Showers & Panels',
    subcategory: 'Overhead Showers',
    regularPrice: 16000,
    offerPrice: 12800,
    discountPercent: 20,
    stock: 28,
    featured: true,
    active: true,
    image: '/images/prod-shower.png',
    description: 'Ultra-slim stainless steel rain shower head with thermostatic diverter.',
    specs: '300x300 mm • Brushed Chrome / Gold',
  },
  {
    id: 'PRD-03',
    sku: 'BTX-WC-309',
    name: 'Wall Hung WC',
    category: 'Sanitaryware',
    subcategory: 'Rimless Toilets',
    regularPrice: 22000,
    offerPrice: 18500,
    discountPercent: 16,
    stock: 19,
    featured: true,
    active: true,
    image: '/images/prod-commode.png',
    description: 'Rimless tornado flush wall-hung commode with UF soft-close seat.',
    specs: '540x360x365 mm • Concealed Cistern Ready',
  },
  {
    id: 'PRD-04',
    sku: 'BTX-VAN-412',
    name: 'Bathroom Vanity',
    category: 'Washbasins & Vanities',
    subcategory: 'Floating Vanities',
    regularPrice: 30000,
    offerPrice: 24000,
    discountPercent: 20,
    stock: 14,
    featured: true,
    active: true,
    image: '/images/prod-mirror.png',
    description: 'Waterproof HDHMR floating vanity cabinet with integrated ceramic basin.',
    specs: '900x480x500 mm • Fluted Walnut Finish',
  },
  {
    id: 'PRD-05',
    sku: 'BTX-MIR-502',
    name: 'Smart LED Mirror',
    category: 'Mirrors & Lighting',
    subcategory: 'Anti-Fog Mirrors',
    regularPrice: 11000,
    offerPrice: 8800,
    discountPercent: 20,
    stock: 6,
    featured: false,
    active: true,
    image: '/images/prod-mirror.png',
    description: 'Touch sensor backlit mirror with 3-colour temperature and defogger.',
    specs: '24 Inch Round • IP44 Rated',
  },
  {
    id: 'PRD-06',
    sku: 'BTX-FCT-608',
    name: 'Brushed Gold Basin Mixer',
    category: 'Faucets & Mixers',
    subcategory: 'Single Lever Mixers',
    regularPrice: 7800,
    offerPrice: 6400,
    discountPercent: 18,
    stock: 54,
    featured: false,
    active: true,
    image: '/images/prod-faucet.png',
    description: 'PVD brushed gold brass single-lever basin mixer with ceramic cartridge.',
    specs: 'Solid Brass • 7-Year Warranty',
  },
];

export const INITIAL_ADMIN_CATEGORIES: AdminCategory[] = [
  {
    id: 'CAT-01',
    name: 'Sanitaryware',
    subcategories: ['Rimless Toilets', 'One-Piece WCs', 'Concealed Cisterns'],
    productCount: 48,
    image: '/images/prod-commode.png',
    active: true,
  },
  {
    id: 'CAT-02',
    name: 'Washbasins & Vanities',
    subcategories: ['Table Top Basins', 'Floating Vanities', 'Stone Basins'],
    productCount: 64,
    image: '/images/prod-basin.png',
    active: true,
  },
  {
    id: 'CAT-03',
    name: 'Showers & Panels',
    subcategories: ['Overhead Showers', 'Thermostatic Mixers', 'Shower Enclosures'],
    productCount: 52,
    image: '/images/prod-shower.png',
    active: true,
  },
  {
    id: 'CAT-04',
    name: 'Faucets & Mixers',
    subcategories: ['Single Lever Mixers', 'Wall Mixers', 'Health Faucets'],
    productCount: 58,
    image: '/images/prod-faucet.png',
    active: true,
  },
  {
    id: 'CAT-05',
    name: 'Mirrors & Lighting',
    subcategories: ['Anti-Fog Mirrors', 'LED Profiles', 'Cabinet Mirrors'],
    productCount: 34,
    image: '/images/prod-mirror.png',
    active: true,
  },
];

export const INITIAL_ADMIN_PACKAGES: AdminPackage[] = [
  {
    id: 'PKG-01',
    name: 'Bathex Essential',
    price: 135000,
    discountPrice: 119000,
    duration: '10-12 Days',
    description: 'Clean, budget-friendly bathroom refresh with durable waterproofing & essential fixtures.',
    inclusions: ['Waterproofing', 'Anti-skid Ceramic Tiles', 'Western WC', 'Basin & Chrome Taps'],
    installationDetails: 'Includes basic dismantling, plumbing updates & fixture commissioning.',
    featured: true,
    available: true,
    image: '/images/gallery-5-after.png',
  },
  {
    id: 'PKG-02',
    name: 'Bathex Classic',
    price: 165000,
    discountPrice: 149000,
    duration: '12-15 Days',
    description: 'Complete essential bathroom makeover with waterproofing, anti-skid tiles & branded fittings.',
    inclusions: ['Waterproofing', 'Anti-skid Floor & Wall Tiles', 'Wall-Hung WC', 'Basin & Mixer'],
    installationDetails: 'Includes demolition, plumbing rerouting, tiling & fixture commissioning.',
    featured: true,
    available: true,
    image: '/images/pkg-classic.png',
  },
  {
    id: 'PKG-03',
    name: 'Bathex Premium',
    price: 279000,
    discountPrice: 249000,
    duration: '15-20 Days',
    description: 'Designer vanity, toughened glass partition, concealed cistern and rain shower setup.',
    inclusions: ['Italian-look Large Tiles', 'Toughened Glass Partition', 'Floating Vanity', 'Rain Shower'],
    installationDetails: 'Includes 3D design approval, concealed diverters, laser-level tiling & deep clean.',
    featured: true,
    available: true,
    image: '/images/pkg-premium.png',
  },
  {
    id: 'PKG-04',
    name: 'Bathex Suite',
    price: 445000,
    discountPrice: 399000,
    duration: '21-28 Days',
    description: 'Flagship spa-grade suite with freestanding tub or steam enclosure & smart LED mirror.',
    inclusions: ['Freestanding Bathtub', 'Smart WC', 'Brushed Gold PVD Fittings', 'Warm Architectural LED'],
    installationDetails: 'Dedicated site supervisor, premium marble-look slab installation & 5-year warranty.',
    featured: true,
    available: true,
    image: '/images/pkg-suite.png',
  },
];

export const INITIAL_CUSTOM_PACKAGE_REQS: AdminCustomPackageReq[] = [
  {
    id: 'CPR-201',
    customer: 'Siddharth Rao',
    areaSqFt: 110,
    budget: 450000,
    requirements: 'Double vanity + Jacuzzi tub + smart mirror in Banjara Hills villa.',
    status: 'Pending Review',
    date: '26 Dec 2026',
  },
  {
    id: 'CPR-202',
    customer: 'Neha Kapoor',
    areaSqFt: 68,
    budget: 210000,
    requirements: 'Senior-friendly grab bars, anti-skid stone tiles & walk-in shower.',
    status: 'Quoted',
    date: '24 Dec 2026',
  },
];

export const INITIAL_ADMIN_SERVICES: AdminService[] = [
  {
    id: 'SRV-01',
    name: 'Complete Bathroom Renovation',
    category: 'Turnkey Renovation',
    duration: '12-21 Days',
    startingPrice: 800,
    image: '/images/pkg-premium.png',
    active: true,
    description: 'End-to-end civil, plumbing, waterproofing, tiling and fixture installation.',
  },
  {
    id: 'SRV-02',
    name: 'Waterproofing & Leakage Repair',
    category: 'Civil & Waterproofing',
    duration: '3-5 Days',
    startingPrice: 18500,
    image: '/images/service-waterproofing.png',
    active: true,
    description: 'Multi-coat elastomeric waterproofing with 48-hour flood test certification.',
  },
  {
    id: 'SRV-03',
    name: 'Shower Enclosure & Glass Partition',
    category: 'Glass & Hardware',
    duration: '2 Days',
    startingPrice: 24000,
    image: '/images/gallery-2-after.png',
    active: true,
    description: '10mm toughened Saint-Gobain glass with matte black or gold SS304 hinges.',
  },
  {
    id: 'SRV-04',
    name: 'Sanitaryware & Vanity Replacement',
    category: 'Fixture Upgrade',
    duration: '1-2 Days',
    startingPrice: 9500,
    image: '/images/prod-basin.png',
    active: true,
    description: 'Clean swap of existing WC, washbasin, vanity and mixers without breaking tiles.',
  },
];

export const INITIAL_ADMIN_CUSTOMERS: AdminCustomer[] = [
  {
    id: 'CUST-101',
    name: 'Kavya Reddy',
    phone: '+91 98480 11223',
    email: 'kavya.reddy@example.com',
    city: 'Hyderabad',
    totalOrders: 3,
    totalProjects: 1,
    totalSpent: 227500,
    lastActive: '27 Dec 2026',
    notes: 'Prefers brushed gold fittings and warm 3000K lighting.',
    orderHistory: ['#ORD-1246 (₹42,500)'],
    projectHistory: ['PRJ-1044 - Modern Bathroom Makeover (Completed)'],
    paymentHistory: ['PAY-8812 - ₹1,85,000 Received', 'PAY-8840 - ₹42,500 Received'],
    enquiryHistory: ['ENQ-402 - Site inspection completed'],
  },
  {
    id: 'CUST-102',
    name: 'Rahul Verma',
    phone: '+91 98490 33445',
    email: 'rahul.verma@example.com',
    city: 'Hyderabad',
    totalOrders: 2,
    totalProjects: 1,
    totalSpent: 175000,
    lastActive: '26 Dec 2026',
    notes: 'Requested weekend site supervision updates via WhatsApp.',
    orderHistory: ['#ORD-1245 (₹1,75,000)'],
    projectHistory: ['PRJ-1043 - Premium Bath Setup (Planning)'],
    paymentHistory: ['PAY-8832 - ₹87,500 Advance Received'],
    enquiryHistory: ['ENQ-408 - Premium package enquiry'],
  },
  {
    id: 'CUST-103',
    name: 'Arjun Kumar',
    phone: '+91 97011 22334',
    email: 'arjun.k@example.com',
    city: 'Hyderabad',
    totalOrders: 4,
    totalProjects: 2,
    totalSpent: 474000,
    lastActive: '24 Dec 2026',
    notes: 'Repeat villa client. Second master bath scheduled in Jan 2027.',
    orderHistory: ['#ORD-1243 (₹2,25,000)'],
    projectHistory: ['PRJ-1045 - Luxury Bathroom Renovation (78%)'],
    paymentHistory: ['PAY-8820 - ₹2,25,000 Partial Received'],
    enquiryHistory: ['ENQ-395 - Luxury villa makeover'],
  },
  {
    id: 'CUST-104',
    name: 'Meera Iyer',
    phone: '+91 98450 77889',
    email: 'meera.iyer@example.com',
    city: 'Bengaluru',
    totalOrders: 2,
    totalProjects: 1,
    totalSpent: 435750,
    lastActive: '22 Dec 2026',
    notes: 'Architect referral. Needs GST tax invoice on company name.',
    orderHistory: ['#ORD-1242 (₹36,750)'],
    projectHistory: ['PRJ-1042 - Master Suite Spa Remodel (30%)'],
    paymentHistory: ['PAY-8805 - ₹36,750 Received'],
    enquiryHistory: ['ENQ-389 - Spa remodel consultation'],
  },
];

export const INITIAL_ADMIN_ENQUIRIES: AdminEnquiry[] = [
  {
    id: 'ENQ-412',
    name: 'Ajay Sharma',
    phone: '+91 98481 55001',
    email: 'ajay.sharma@example.com',
    type: 'Bathroom Renovation',
    subject: 'Bathroom renovation enquiry',
    budget: '₹2,00,000 - ₹2,50,000',
    location: 'Jubilee Hills, Hyderabad',
    assignedTo: 'Ananya Sharma',
    followUpDate: '28 Dec 2026',
    notes: '2 bathrooms in newly purchased flat.',
    timeAgo: '2 min ago',
    status: 'New',
  },
  {
    id: 'ENQ-411',
    name: 'Priya Nair',
    phone: '+91 98452 66112',
    email: 'priya.nair@example.com',
    type: 'Package Enquiry',
    subject: 'Premium package details',
    budget: '₹1,50,000 - ₹2,00,000',
    location: 'Whitefield, Bengaluru',
    assignedTo: 'Vikram Patel',
    followUpDate: '29 Dec 2026',
    notes: 'Asked for 3D render sample and 14-day timeline.',
    timeAgo: '18 min ago',
    status: 'Follow-up',
  },
  {
    id: 'ENQ-410',
    name: 'Vikram Reddy',
    phone: '+91 99001 77223',
    email: 'vikram.reddy@example.com',
    type: 'Site Inspection',
    subject: 'Site inspection request',
    budget: '₹3,50,000+',
    location: 'Kokapet, Hyderabad',
    assignedTo: 'Rajesh Kumar',
    followUpDate: '27 Dec 2026',
    notes: 'Inspection scheduled for tomorrow 11:00 AM.',
    timeAgo: '42 min ago',
    status: 'Contacted',
  },
];

export const INITIAL_ADMIN_STAFF: AdminStaffMember[] = [
  {
    id: 'STF-1042',
    name: 'Rajesh Kumar',
    role: 'Senior Field Technician',
    department: 'Field Operations',
    phone: '+91 98450 22110',
    email: 'rajesh@bathexstudio.in',
    assignedProjects: 12,
    completedTasks: 48,
    rating: 4.9,
    active: true,
    permissions: ['View Projects', 'Update Progress', 'Upload Site Photos'],
  },
  {
    id: 'STF-1045',
    name: 'Suresh Nair',
    role: 'Plumbing & Waterproofing Lead',
    department: 'Field Operations',
    phone: '+91 98450 33221',
    email: 'suresh@bathexstudio.in',
    assignedProjects: 8,
    completedTasks: 39,
    rating: 4.8,
    active: true,
    permissions: ['View Projects', 'Update Progress', 'Material Requests'],
  },
  {
    id: 'STF-1048',
    name: 'Ananya Sharma',
    role: 'Interior & 3D Design Consultant',
    department: 'Design & Planning',
    phone: '+91 98450 44332',
    email: 'ananya@bathexstudio.in',
    assignedProjects: 6,
    completedTasks: 31,
    rating: 4.9,
    active: true,
    permissions: ['Create Quotations', 'Manage Leads', 'Upload Designs'],
  },
  {
    id: 'STF-1051',
    name: 'Vikram Patel',
    role: 'Sales & Client Executive',
    department: 'Sales & Consultation',
    phone: '+91 98450 55443',
    email: 'vikram@bathexstudio.in',
    assignedProjects: 5,
    completedTasks: 27,
    rating: 4.7,
    active: true,
    permissions: ['Manage Leads', 'Create Quotations', 'Schedule Inspections'],
  },
];

export const INITIAL_INVENTORY: AdminInventoryItem[] = [
  { id: 'INV-01', sku: 'BTX-BSN-101', name: 'Counter Top Basin', category: 'Washbasins', currentStock: 42, minThreshold: 15, unit: 'Units', supplier: 'CeraLux India', lastRestocked: '18 Dec 2026' },
  { id: 'INV-02', sku: 'BTX-SHW-204', name: 'Rain Shower Set', category: 'Showers', currentStock: 28, minThreshold: 10, unit: 'Sets', supplier: 'GroheTech Distributors', lastRestocked: '20 Dec 2026' },
  { id: 'INV-03', sku: 'BTX-MIR-502', name: 'Smart LED Mirror', category: 'Mirrors', currentStock: 6, minThreshold: 12, unit: 'Units', supplier: 'LumiGlass Studio', lastRestocked: '05 Dec 2026' },
  { id: 'INV-04', sku: 'BTX-WPR-901', name: '2K Elastomeric Waterproofing', category: 'Consumables', currentStock: 8, minThreshold: 20, unit: 'Buckets', supplier: 'Dr. Fixit Pro', lastRestocked: '10 Dec 2026' },
];

export const INITIAL_SUPPLIERS: AdminSupplier[] = [
  { id: 'SUP-01', name: 'CeraLux India Pvt Ltd', contactPerson: 'Mahesh Gupta', phone: '+91 98201 11002', city: 'Morbi, Gujarat', category: 'Sanitaryware & Basins', activeOrders: 3 },
  { id: 'SUP-02', name: 'GroheTech Distributors', contactPerson: 'Rohan Mehta', phone: '+91 98112 33440', city: 'Hyderabad', category: 'Showers & Faucets', activeOrders: 2 },
  { id: 'SUP-03', name: 'LumiGlass Studio', contactPerson: 'Priyanka Das', phone: '+91 98451 99887', city: 'Bengaluru', category: 'LED Mirrors & Glass Partitions', activeOrders: 1 },
];

export const INITIAL_PAYMENTS: AdminPayment[] = [
  { id: 'PAY-8840', orderOrProjectId: '#ORD-1246', customer: 'Kavya Reddy', amount: 42500, type: 'Full Payment', method: 'UPI', status: 'Received', date: '27 Dec 2026' },
  { id: 'PAY-8832', orderOrProjectId: '#ORD-1245', customer: 'Rahul Verma', amount: 87500, type: 'Advance', method: 'Bank Transfer', status: 'Received', date: '26 Dec 2026' },
  { id: 'PAY-8820', orderOrProjectId: 'PRJ-1045', customer: 'Arjun Kumar', amount: 112500, type: 'Partial', method: 'Card', status: 'Received', date: '24 Dec 2026' },
  { id: 'PAY-8815', orderOrProjectId: '#ORD-1241', customer: 'Karthik Menon', amount: 149000, type: 'Full Payment', method: 'UPI', status: 'Pending', date: '20 Dec 2026' },
  { id: 'PAY-8802', orderOrProjectId: '#ORD-1231', customer: 'Nikhil Rao', amount: 14500, type: 'Refund', method: 'Bank Transfer', status: 'Refunded', date: '15 Dec 2026' },
];

export const INITIAL_QUOTATIONS: AdminQuotation[] = [
  { id: 'QT-2026-091', customer: 'Rahul Verma', projectTitle: 'Premium Bath Setup', materialCharge: 118000, labourCharge: 42000, discount: 10000, taxPercent: 18, total: 177000, status: 'Approved', date: '25 Dec 2026' },
  { id: 'QT-2026-089', customer: 'Arjun Kumar', projectTitle: 'Luxury Bathroom Renovation', materialCharge: 165000, labourCharge: 55000, discount: 9000, taxPercent: 18, total: 248980, status: 'Invoiced', date: '12 Dec 2026' },
  { id: 'QT-2026-094', customer: 'Ajay Sharma', projectTitle: '2-Bathroom Condo Upgrade', materialCharge: 140000, labourCharge: 48000, discount: 5000, taxPercent: 18, total: 215940, status: 'Sent', date: '27 Dec 2026' },
];

export const INITIAL_OFFERS: AdminOffer[] = [
  { id: 'OFR-01', code: 'BATHEX10', title: 'New Year Renovation Offer', discountLabel: '10% OFF up to ₹15,000', minOrder: 75000, validTill: '31 Jan 2027', usageCount: 42, active: true },
  { id: 'OFR-02', code: 'LUXURY5000', title: 'Flat ₹5,000 Off Suite Package', discountLabel: '₹5,000 Flat Off', minOrder: 200000, validTill: '15 Feb 2027', usageCount: 18, active: true },
  { id: 'OFR-03', code: 'FREESHIP', title: 'Free Delivery on Sanitaryware', discountLabel: 'Free Shipping', minOrder: 10000, validTill: '28 Feb 2027', usageCount: 129, active: true },
];

export const INITIAL_GALLERY: AdminGalleryItem[] = [
  { id: 'GAL-01', title: 'Luxury Matte Marble Makeover', location: 'Jubilee Hills, Hyderabad', category: 'Luxury', image: '/images/gallery-4-after.png', beforeImage: '/images/gallery-3-before.png', featured: true },
  { id: 'GAL-02', title: 'Warm Minimalist Condo Bath', location: 'Indiranagar, Bengaluru', category: 'Renovation', image: '/images/gallery-6-after.png', beforeImage: '/images/gallery-5-before.png', featured: true },
  { id: 'GAL-03', title: 'Freestanding Tub Spa Suite', location: 'Gachibowli, Hyderabad', category: 'Remodelling', image: '/images/pkg-suite.png', beforeImage: '/images/gallery-3-before.png', featured: false },
];

export const INITIAL_TESTIMONIALS: AdminTestimonial[] = [
  { id: 'REV-01', customer: 'Kavya Reddy', location: 'Hyderabad', rating: 5, comment: 'Bathex Studio transformed our dated master bath in 15 days with zero mess.', project: 'PRJ-1044', status: 'Published', date: '23 Dec 2026' },
  { id: 'REV-02', customer: 'Ramesh K.', location: 'Bengaluru', rating: 5, comment: 'Transparent sq.ft pricing and super clean concealed plumbing.', project: 'PRJ-1039', status: 'Published', date: '19 Dec 2026' },
  { id: 'REV-03', customer: 'Vikram Singh', location: 'Hyderabad', rating: 4, comment: 'Great tile finishing and brushed gold hardware quality.', project: 'PRJ-1032', status: 'Pending', date: '26 Dec 2026' },
];

export const INITIAL_SUPPORT_TICKETS: AdminSupportTicket[] = [
  { id: 'TKT-308', customer: 'Sneha Rao', subject: 'Need GST invoice copy for #ORD-1244', priority: 'Medium', status: 'Open', createdAt: '27 Dec 2026, 10:15 AM', lastMessage: 'Please share PDF invoice on my registered email.' },
  { id: 'TKT-307', customer: 'Karthik Menon', subject: 'Reschedule site inspection slot', priority: 'High', status: 'In Progress', createdAt: '26 Dec 2026, 04:40 PM', lastMessage: 'Can we move inspection from 11 AM to 4 PM?' },
  { id: 'TKT-306', customer: 'Meera Iyer', subject: 'Mirror defogger switch demo', priority: 'Low', status: 'Resolved', createdAt: '24 Dec 2026, 01:20 PM', lastMessage: 'Resolved via WhatsApp video call.' },
];

export const INITIAL_NOTIFICATIONS: AdminNotification[] = [
  { id: 'NTF-01', title: 'New Year 10% Off Renovation Campaign', channel: 'WhatsApp', audience: 'All Leads (142)', sentAt: '27 Dec 2026, 09:00 AM', status: 'Delivered' },
  { id: 'NTF-02', title: 'Site Inspection Reminder - 28 Dec', channel: 'SMS', audience: 'Scheduled Visits (6)', sentAt: '26 Dec 2026, 06:00 PM', status: 'Delivered' },
  { id: 'NTF-03', title: 'Invoice & Warranty Certificate Dispatch', channel: 'Email', audience: 'Completed Projects (48)', sentAt: '25 Dec 2026, 02:30 PM', status: 'Delivered' },
];

export const INITIAL_LOCATIONS: AdminLocation[] = [
  { id: 'LOC-01', city: 'Hyderabad', zones: 'Hitech City, Jubilee Hills, Banjara Hills, Gachibowli, Madhapur, Kondapur', pincodes: '500033, 500034, 500081, 500032, 500084', inspectionFee: 0, activeProjects: 68, active: true },
  { id: 'LOC-02', city: 'Bengaluru', zones: 'Indiranagar, Koramangala, Whitefield, HSR Layout, Jayanagar', pincodes: '560038, 560034, 560066, 560102', inspectionFee: 0, activeProjects: 42, active: true },
  { id: 'LOC-03', city: 'Chennai', zones: 'Adyar, Anna Nagar, Velachery, OMR', pincodes: '600020, 600040, 600042', inspectionFee: 499, activeProjects: 14, active: true },
];
