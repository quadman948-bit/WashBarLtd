import React, { useState, useEffect } from 'react';
import { Menu } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  onOpenMenu: () => void;
  onOpenServices: () => void;
  onOpenAbout: () => void;
  onOpenContact: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenMenu,
  onOpenServices,
  onOpenAbout,
  onOpenContact,
}) => {
  const [visitorLocation, setVisitorLocation] = useState<string>('New York USA');
  const [visitorTime, setVisitorTime] = useState<string>('11:10 PM');

  useEffect(() => {
    const updateLocationAndTime = () => {
      try {
        const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
        const city = timeZone.includes('/')
          ? timeZone.split('/')[1].replace(/_/g, ' ')
          : timeZone;
        
        const now = new Date();
        const timeStr = now.toLocaleTimeString([], {
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        });

        setVisitorLocation(city.toLowerCase().includes('york') ? 'New York USA' : city);
        setVisitorTime(timeStr);
      } catch {
        setVisitorLocation('New York USA');
        setVisitorTime('11:10 PM');
      }
    };

    updateLocationAndTime();
    const interval = setInterval(updateLocationAndTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="relative z-30 w-full px-5 sm:px-8 lg:px-12 pt-6 pb-2 select-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Left Side: Brand Text Logo */}
        <div className="flex items-center">
          <BrandLogo
            theme="dark"
            size="md"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          />
        </div>

        {/* Center: Visitor Location/Time + Nav Bar with Options */}
        <div className="flex items-center gap-3 sm:gap-5">
          {/* Live Visitor Location & Time */}
          <div className="flex flex-col text-center sm:text-right select-none min-w-[75px]">
            <span className="text-[11px] sm:text-xs font-medium text-white/80 tracking-wide truncate max-w-[120px]">
              {visitorLocation}
            </span>
            <span className="text-xs sm:text-sm font-semibold text-white tracking-wider">
              {visitorTime}
            </span>
          </div>

          {/* Extended Frosted Pill Navigation Bar (Desktop / PC only) with Brand Blue Accents */}
          <nav 
            id="header-extended-nav"
            className="hidden md:flex h-10 sm:h-11 px-2 sm:px-3 rounded-full bg-black/40 hover:bg-black/60 border border-white/20 hover:border-[#094BC4]/50 backdrop-blur-xl shadow-lg items-center gap-1 sm:gap-1.5 transition-all"
          >
            <button
              onClick={onOpenServices}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-white/90 hover:text-white hover:bg-[#094BC4] active:scale-95 transition-all cursor-pointer whitespace-nowrap"
            >
              Our Services
            </button>
            <button
              onClick={onOpenAbout}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-white/90 hover:text-white hover:bg-[#094BC4] active:scale-95 transition-all cursor-pointer whitespace-nowrap"
            >
              About Us
            </button>
            <button
              onClick={onOpenContact}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-white/90 hover:text-white hover:bg-[#094BC4] active:scale-95 transition-all cursor-pointer whitespace-nowrap"
            >
              Contact Us
            </button>
          </nav>
        </div>

        {/* Right Side: Hamburger Menu Button with Brand Blue Accent on hover */}
        <div className="flex items-center">
          <button
            id="header-mobile-menu-btn"
            onClick={onOpenMenu}
            className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/40 hover:bg-[#094BC4] active:scale-95 transition-all text-white border border-white/20 hover:border-[#094BC4] backdrop-blur-md cursor-pointer shadow-sm group"
            aria-label="Open navigation menu"
          >
            <Menu size={18} className="group-hover:scale-105 transition-transform" />
          </button>
        </div>

      </div>
    </header>
  );
};
