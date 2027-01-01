import React, { useEffect, useState } from 'react';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { GalleryModal } from './components/GalleryModal';
import { Header } from './components/Header';
import { MobileBottomNav } from './components/MobileBottomNav';
import { PackageModal } from './components/PackageModal';
import { ProductModal } from './components/ProductModal';
import { ServiceModal } from './components/ServiceModal';
import { SplashScreen } from './components/SplashScreen';
import { AppProvider, useApp } from './context/AppContext';
import { AboutPage } from './pages/AboutPage';
import { AccountPage } from './pages/AccountPage';
import { AdminLoginPage } from './pages/AdminLoginPage';
import { AdminPanelPage } from './pages/AdminPanelPage';
import { BookingPage } from './pages/BookingPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ContactPage } from './pages/ContactPage';
import { FaqsPage } from './pages/FaqsPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { ProductsPage } from './pages/ProductsPage';
import { ServicesPage } from './pages/ServicesPage';
import { StaffDashboardPage } from './pages/StaffDashboardPage';
import { StaffLoginPage } from './pages/StaffLoginPage';

const MainShell: React.FC = () => {
  const {
    currentPage,
    isLoggedIn,
    toastMessage,
    selectedPackageModal,
    selectedProductModal,
    selectedServiceModal,
    selectedGalleryModal,
  } = useApp();

  const [showSplash, setShowSplash] = useState<boolean>(true);

  const [adminLoggedIn, setAdminLoggedIn] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.sessionStorage.getItem('bathex_admin_auth') !== 'false';
    }
    return true;
  });

  const handleAdminLogin = () => {
    setAdminLoggedIn(true);
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem('bathex_admin_auth', 'true');
      window.history.pushState({}, '', '/admin');
    }
  };

  const handleAdminLogout = () => {
    setAdminLoggedIn(false);
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem('bathex_admin_auth', 'false');
      window.history.pushState({}, '', '/admin');
    }
  };

  const [staffLoggedIn, setStaffLoggedIn] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.sessionStorage.getItem('bathex_staff_auth') === 'true';
    }
    return false;
  });

  const handleStaffLogin = () => {
    setStaffLoggedIn(true);
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem('bathex_staff_auth', 'true');
      window.history.pushState({}, '', '/staff/dashboard');
    }
  };

  const handleStaffLogout = () => {
    setStaffLoggedIn(false);
    if (typeof window !== 'undefined') {
      window.sessionStorage.removeItem('bathex_staff_auth');
      window.history.pushState({}, '', '/staff');
    }
  };

  const hasDetailOpen = Boolean(
    selectedPackageModal ||
    selectedProductModal ||
    selectedServiceModal ||
    selectedGalleryModal
  );

  useEffect(() => {
    if (hasDetailOpen) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [hasDetailOpen]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'products':
        return <ProductsPage />;
      case 'services':
        return <ServicesPage />;
      case 'how-it-works':
        return <HowItWorksPage />;
      case 'gallery':
        return <GalleryPage />;
      case 'about':
        return <AboutPage />;
      case 'faqs':
        return <FaqsPage />;
      case 'contact':
        return <ContactPage />;
      case 'cart':
        return <CartPage />;
      case 'checkout':
        return <CheckoutPage />;
      case 'order-confirmation':
        return <OrderConfirmationPage />;
      case 'account':
        return <AccountPage />;
      case 'booking':
        return <BookingPage />;
      default:
        return <HomePage />;
    }
  };

  if (showSplash && currentPage !== 'admin' && currentPage !== 'staff') {
    return <SplashScreen onDone={() => setShowSplash(false)} />;
  }

  if (currentPage === 'admin') {
    return (
      <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[#F4F6FA]">
        {adminLoggedIn ? (
          <AdminPanelPage onLogout={handleAdminLogout} />
        ) : (
          <AdminLoginPage onLoginSuccess={handleAdminLogin} />
        )}
        {toastMessage && (
          <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border border-gold bg-navy px-5 py-2.5 text-xs font-bold text-gold-light shadow-xl">
            {toastMessage}
          </div>
        )}
      </div>
    );
  }

  if (currentPage === 'staff') {
    return (
      <div className="min-h-screen w-full max-w-full overflow-x-clip bg-white">
        {staffLoggedIn ? (
          <StaffDashboardPage onLogout={handleStaffLogout} />
        ) : (
          <StaffLoginPage onLoginSuccess={handleStaffLogin} />
        )}
        {toastMessage && (
          <div className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full border border-gold bg-navy px-5 py-2.5 text-xs font-bold text-gold-light shadow-xl md:bottom-8">
            {toastMessage}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full max-w-full flex-col overflow-x-clip bg-white">
      {hasDetailOpen ? (
        <>
          <PackageModal />
          <ProductModal />
          <ServiceModal />
          <GalleryModal />
        </>
      ) : (
        <>
          <Header />
          <main className="w-full max-w-full flex-1 pt-[56px] md:pt-[131px]">
            <div key={currentPage} className="animate-page-enter">
              {renderPage()}
            </div>
          </main>
          {!(currentPage === 'account' && isLoggedIn) && <Footer />}
          <MobileBottomNav />
          <FloatingActions />
        </>
      )}

      {toastMessage && (
        <div className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full border border-gold bg-navy px-5 py-2.5 text-xs font-bold text-gold-light shadow-xl md:bottom-8">
          {toastMessage}
        </div>
      )}
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <MainShell />
    </AppProvider>
  );
}

export default App;
