export type PageRoute =
  | 'home'
  | 'products'
  | 'services'
  | 'how-it-works'
  | 'gallery'
  | 'about'
  | 'faqs'
  | 'contact'
  | 'cart'
  | 'checkout'
  | 'order-confirmation'
  | 'account'
  | 'booking'
  | 'staff'
  | 'admin';

export interface RenovationPackage {
  id: 'essential' | 'classic' | 'premium' | 'suite';
  name: string;
  pricePerSqFt: number;
  tagline: string;
  badge?: string;
  image: string;
  gallery: string[];
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  customizationOptions: string[];
  timeline: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  brand: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
  unitLabel?: string;
  gstPercent: number;
  rating: number;
  reviewsCount: number;
  image: string;
  images: string[];
  inStock: boolean;
  description: string;
  specifications: Record<string, string>;
  sizes: string[];
  colors: string[];
}

export interface ServiceItem {
  id: string;
  name: string;
  shortDesc: string;
  description: string;
  image: string;
  iconName: string;
  highlights: string[];
  estimatedDuration: string;
}

export interface GalleryProject {
  id: string;
  title: string;
  location: string;
  category: 'Renovation' | 'New Construction' | 'Remodelling' | 'Luxury';
  imageCount: number;
  image: string;
  images: string[];
  hasBeforeAfter?: boolean;
  beforeImage?: string;
  beforeAfterImage?: string;
  areaSqFt: string;
  packageUsed: string;
  duration: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  avatar: string;
  projectType: string;
}

export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

export interface OrderRecord {
  orderNumber: string;
  date: string;
  status: 'Confirmed' | 'Processing' | 'Shipped' | 'Delivered';
  items: CartItem[];
  subtotal: number;
  gstTotal: number;
  deliveryCharge: number;
  discount: number;
  total: number;
  customerName: string;
  mobile: string;
  email: string;
  shippingAddress: string;
  paymentMethod: string;
}

export interface BookingRecord {
  id: string;
  fullName: string;
  mobile: string;
  whatsapp: string;
  email: string;
  propertyLocation: string;
  address: string;
  bathroomType: 'New Bathroom' | 'Existing Bathroom';
  length: string;
  width: string;
  packageId: string;
  visitDate: string;
  visitTime: string;
  requirements: string;
  status: 'Scheduled' | 'Site Visit Pending' | 'Quotation Ready';
}
