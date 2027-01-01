import React, { createContext, useContext, useEffect, useState } from 'react';
import { PRODUCTS } from '../data/siteData';
import {
  fetchBookingsFromDb,
  fetchOrdersFromDb,
  saveBookingToDb,
  saveOrderToDb,
} from '../lib/db';
import {
  BookingRecord,
  CartItem,
  GalleryProject,
  OrderRecord,
  PageRoute,
  Product,
  RenovationPackage,
  ServiceItem,
} from '../types';

interface UserProfile {
  name: string;
  email: string;
  phone: string;
  addresses: string[];
}

export type CustomerTab = 'home' | 'orders' | 'projects' | 'payments' | 'profile';

interface AppContextType {
  currentPage: PageRoute;
  navigate: (page: PageRoute) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  cart: CartItem[];
  addToCart: (product: Product, qty?: number, size?: string, color?: string) => void;
  updateCartQty: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  cartCount: number;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  selectedPackageModal: RenovationPackage | null;
  setSelectedPackageModal: (pkg: RenovationPackage | null) => void;
  selectedProductModal: Product | null;
  setSelectedProductModal: (prod: Product | null) => void;
  selectedServiceModal: ServiceItem | null;
  setSelectedServiceModal: (srv: ServiceItem | null) => void;
  selectedGalleryModal: GalleryProject | null;
  setSelectedGalleryModal: (proj: GalleryProject | null) => void;
  preselectedBookingPackage: string;
  setPreselectedBookingPackage: (pkgId: string) => void;
  isLoggedIn: boolean;
  setIsLoggedIn: (v: boolean) => void;
  customerTab: CustomerTab;
  setCustomerTab: (tab: CustomerTab) => void;
  user: UserProfile;
  setUser: React.Dispatch<React.SetStateAction<UserProfile>>;
  orders: OrderRecord[];
  lastOrder: OrderRecord | null;
  placeOrder: (order: Omit<OrderRecord, 'orderNumber' | 'date' | 'status'>) => OrderRecord;
  bookings: BookingRecord[];
  addBooking: (booking: Omit<BookingRecord, 'id' | 'status'>) => BookingRecord;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const INITIAL_ORDERS: OrderRecord[] = [
  {
    orderNumber: 'BTX-2026-1042',
    date: '18 Dec 2026',
    status: 'Shipped',
    items: [
      { product: PRODUCTS[2], quantity: 1, selectedSize: '12 Inch', selectedColor: 'Brushed Gold' },
      { product: PRODUCTS[5], quantity: 1, selectedSize: '24 Inch Round', selectedColor: 'Warm Backlit' },
    ],
    subtotal: 22498,
    gstTotal: 4050,
    deliveryCharge: 0,
    discount: 1000,
    total: 25548,
    customerName: 'Ramesh K.',
    mobile: '+91 9845012345',
    email: 'ramesh.k@example.com',
    shippingAddress: '42, 12th Main, Indiranagar, Bengaluru, Karnataka - 560038',
    paymentMethod: 'UPI (GPay / PhonePe)',
  },
];

const INITIAL_BOOKINGS: BookingRecord[] = [
  {
    id: 'BK-2026-308',
    fullName: 'Ramesh K.',
    mobile: '+91 9845012345',
    whatsapp: '+91 9845012345',
    email: 'ramesh.k@example.com',
    propertyLocation: 'Bengaluru',
    address: '42, 12th Main, Indiranagar, Bengaluru',
    bathroomType: 'Existing Bathroom',
    length: '8',
    width: '6',
    packageId: 'premium',
    visitDate: '2026-12-28',
    visitTime: '11:00 AM',
    requirements: 'Looking for walk-in glass partition and brushed gold fittings.',
    status: 'Quotation Ready',
  },
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const getInitialRoute = (): PageRoute => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname.toLowerCase();
      if (path.startsWith('/admin')) return 'admin';
      if (path.startsWith('/staff')) return 'staff';
      if (path.startsWith('/customer')) return 'account';
    }
    return 'home';
  };

  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialRoute);
  const [selectedCategory, setSelectedCategory] = useState<string>('All Products');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>(['prod-3', 'prod-6']);
  const [selectedPackageModal, setSelectedPackageModal] = useState<RenovationPackage | null>(null);
  const [selectedProductModal, setSelectedProductModal] = useState<Product | null>(null);
  const [selectedServiceModal, setSelectedServiceModal] = useState<ServiceItem | null>(null);
  const [selectedGalleryModal, setSelectedGalleryModal] = useState<GalleryProject | null>(null);
  const [preselectedBookingPackage, setPreselectedBookingPackage] = useState<string>('premium');
  const [isLoggedIn, setIsLoggedInState] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.sessionStorage.getItem('bathex_customer_auth') === 'true';
    }
    return false;
  });
  const [customerTab, setCustomerTab] = useState<CustomerTab>('home');
  const setIsLoggedIn = (v: boolean) => {
    setIsLoggedInState(v);
    if (typeof window !== 'undefined') {
      if (v) window.sessionStorage.setItem('bathex_customer_auth', 'true');
      else window.sessionStorage.removeItem('bathex_customer_auth');
    }
  };
  const [user, setUser] = useState<UserProfile>({
    name: 'Ramesh Kumar',
    email: 'ramesh.k@example.com',
    phone: '+91 9845012345',
    addresses: [
      '42, 12th Main, Indiranagar, Bengaluru, Karnataka - 560038',
      'Flat 405, Prestige Lakeside, Whitefield, Bengaluru - 560066',
    ],
  });
  const [orders, setOrders] = useState<OrderRecord[]>(INITIAL_ORDERS);
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(INITIAL_ORDERS[0]);
  const [bookings, setBookings] = useState<BookingRecord[]>(INITIAL_BOOKINGS);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  useEffect(() => {
    const onPopState = () => {
      const path = window.location.pathname.toLowerCase();
      if (path.startsWith('/admin')) {
        setCurrentPage('admin');
      } else if (path.startsWith('/staff')) {
        setCurrentPage('staff');
      } else if (path.startsWith('/customer')) {
        setCurrentPage('account');
      } else {
        setCurrentPage('home');
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      const [dbOrders, dbBookings] = await Promise.all([
        fetchOrdersFromDb(),
        fetchBookingsFromDb(),
      ]);
      if (!active) return;
      if (dbOrders && dbOrders.length > 0) setOrders(dbOrders);
      if (dbBookings && dbBookings.length > 0) setBookings(dbBookings);
    })();
    return () => {
      active = false;
    };
  }, []);

  const navigate = (page: PageRoute) => {
    setCurrentPage(page);
    if (typeof window !== 'undefined') {
      const targetPath =
        page === 'admin'
          ? '/admin'
          : page === 'staff'
          ? '/staff'
          : page === 'account'
          ? '/customer'
          : '/';
      if (window.location.pathname !== targetPath) {
        window.history.pushState({}, '', targetPath);
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (product: Product, qty = 1, size?: string, color?: string) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [
        ...prev,
        {
          product,
          quantity: qty,
          selectedSize: size || product.sizes[0],
          selectedColor: color || product.colors[0],
        },
      ];
    });
    showToast(`${product.name} added to cart`);
  };

  const updateCartQty = (productId: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.product.id === productId ? { ...i, quantity: qty } : i))
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      showToast(exists ? 'Removed from wishlist' : 'Saved to wishlist');
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const placeOrder = (
    orderData: Omit<OrderRecord, 'orderNumber' | 'date' | 'status'>
  ): OrderRecord => {
    const newOrder: OrderRecord = {
      ...orderData,
      orderNumber: `BTX-2026-${Math.floor(1100 + Math.random() * 8800)}`,
      date: '24 Dec 2026',
      status: 'Confirmed',
    };
    setOrders((prev) => [newOrder, ...prev]);
    setLastOrder(newOrder);
    clearCart();
    void saveOrderToDb(newOrder);
    return newOrder;
  };

  const addBooking = (
    bookingData: Omit<BookingRecord, 'id' | 'status'>
  ): BookingRecord => {
    const newBooking: BookingRecord = {
      ...bookingData,
      id: `BK-2026-${Math.floor(400 + Math.random() * 599)}`,
      status: 'Scheduled',
    };
    setBookings((prev) => [newBooking, ...prev]);
    void saveBookingToDb(newBooking);
    return newBooking;
  };

  return (
    <AppContext.Provider
      value={{
        currentPage,
        navigate,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        cart,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        cartCount,
        wishlist,
        toggleWishlist,
        selectedPackageModal,
        setSelectedPackageModal,
        selectedProductModal,
        setSelectedProductModal,
        selectedServiceModal,
        setSelectedServiceModal,
        selectedGalleryModal,
        setSelectedGalleryModal,
        preselectedBookingPackage,
        setPreselectedBookingPackage,
        isLoggedIn,
        setIsLoggedIn,
        customerTab,
        setCustomerTab,
        user,
        setUser,
        orders,
        lastOrder,
        placeOrder,
        bookings,
        addBooking,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
