import React from 'react';
import { Home, Image, Info, LayoutGrid, Wrench } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageRoute } from '../types';

export const MobileBottomNav: React.FC = () => {
  const { currentPage, navigate, isLoggedIn } = useApp();

  if (currentPage === 'account' && isLoggedIn) {
    return null;
  }

  const tabs: { label: string; route: PageRoute; icon: React.ReactNode }[] = [
    { label: 'Home', route: 'home', icon: <Home className="h-5 w-5" /> },
    { label: 'Products', route: 'products', icon: <LayoutGrid className="h-5 w-5" /> },
    { label: 'Packages', route: 'services', icon: <Wrench className="h-5 w-5" /> },
    { label: 'Gallery', route: 'gallery', icon: <Image className="h-5 w-5" /> },
    { label: 'About Us', route: 'about', icon: <Info className="h-5 w-5" /> },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-gold/25 bg-navy px-2 py-1.5 shadow-[0_-4px_20px_rgba(0,0,0,0.2)] md:hidden">
      <div className="grid grid-cols-5 items-center">
        {tabs.map((tab) => {
          const isActive = currentPage === tab.route;
          return (
            <button
              key={tab.route}
              onClick={() => navigate(tab.route)}
              className={`flex flex-col items-center justify-center gap-0.5 rounded-lg py-1 text-[11px] font-medium transition ${
                isActive ? 'text-gold' : 'text-white/75 hover:text-white'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
