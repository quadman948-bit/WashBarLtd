import React, { useState, useEffect } from 'react';
import { X, Sparkles, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BrandLogo } from './BrandLogo';

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectAbout: () => void;
  onSelectHowItWorks: () => void;
  onSelectServices: () => void;
  onSelectWhyChooseUs: () => void;
  onSelectTestimonials?: () => void;
  onSelectFAQ?: () => void;
  onSelectContact: () => void;
}

export const MenuOverlay: React.FC<MenuOverlayProps> = ({
  isOpen,
  onClose,
  onSelectAbout,
  onSelectHowItWorks,
  onSelectServices,
  onSelectWhyChooseUs,
  onSelectTestimonials,
  onSelectFAQ,
  onSelectContact,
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
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="fullscreen-menu-overlay"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-white text-zinc-950 flex flex-col justify-between select-none overflow-y-auto"
        >
          {/* Top Header Bar */}
          <header className="w-full px-5 sm:px-10 lg:px-16 pt-6 sm:pt-8 pb-3">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
              
              {/* Left Brand Text Logo */}
              <div 
                className="flex items-center cursor-pointer"
                onClick={onClose}
              >
                <BrandLogo
                  theme="light"
                  size="md"
                  onClick={onClose}
                />
              </div>

              {/* Center: Location & Time */}
              <div className="flex flex-col text-center select-none">
                <span className="text-[11px] sm:text-xs font-medium text-zinc-500 tracking-normal">
                  {visitorLocation}
                </span>
                <span className="text-xs sm:text-sm font-semibold text-zinc-900 tracking-tight">
                  {visitorTime}
                </span>
              </div>

              {/* Top Right: Collapse (X) Button */}
              <div className="flex items-center">
                <button
                  id="menu-overlay-close-btn"
                  onClick={onClose}
                  aria-label="Close menu"
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-zinc-100 hover:bg-[#094BC4] hover:text-white active:scale-95 transition-all text-zinc-900 flex items-center justify-center cursor-pointer shadow-xs border border-zinc-200 hover:border-[#094BC4]"
                >
                  <X size={18} />
                </button>
              </div>

            </div>
          </header>

          {/* Main Content Area */}
          <main className="w-full max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 my-auto py-6 sm:py-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 md:gap-12 items-center">
              
              {/* Left Column: Folded Clothes/Knitwear Image with Brand Badge */}
              <div className="md:col-span-5 flex flex-col items-center md:items-start justify-center order-2 md:order-1 gap-3">
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.08 }}
                  className="relative w-full max-w-[260px] sm:max-w-[300px] md:max-w-[340px] aspect-[4/3] rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg bg-zinc-100 border-2 border-zinc-100 hover:border-[#094BC4]/30 transition-colors group"
                >
                  <img
                    src="https://plus.unsplash.com/premium_photo-1676587710768-3c36f6aa9fdd?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODh8fGxhdW5kcnklMjBjbG90aGVzfGVufDB8fDB8fHww"
                    alt="Soft knitwear, socks, and woolen clothes folded neatly"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Brand Floating Badge */}
                  <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md border border-[#094BC4]/20 shadow-md flex items-center gap-1.5">
                    <Sparkles size={13} className="text-[#094BC4]" />
                    <span className="text-[11px] font-bold text-[#094BC4]">WashBar Pure Care</span>
                  </div>
                </motion.div>

                {/* Direct quick action banner */}
                <button
                  onClick={() => {
                    onClose();
                    onSelectServices();
                  }}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#094BC4] hover:text-[#073ca1] transition-colors cursor-pointer group"
                >
                  <span>Claim 50% Launch Discount</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              {/* Right Column: Navigation Items with Brand Blue Hover */}
              <div className="md:col-span-7 flex flex-col items-center md:items-end justify-center order-1 md:order-2">
                <nav className="flex flex-col items-center md:items-end space-y-3 sm:space-y-4 md:space-y-5">
                  {[
                    { label: 'About Us', action: onSelectAbout },
                    { label: 'How It Works', action: onSelectHowItWorks },
                    { label: 'Our Services', action: onSelectServices },
                    { label: 'Why Choose Us', action: onSelectWhyChooseUs },
                    ...(onSelectTestimonials ? [{ label: 'Testimonials', action: onSelectTestimonials }] : []),
                    ...(onSelectFAQ ? [{ label: 'FAQ', action: onSelectFAQ }] : []),
                    { label: 'Contact Us', action: onSelectContact },
                  ].map((item, idx) => (
                    <motion.button
                      key={item.label}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.35, delay: 0.08 + idx * 0.05 }}
                      onClick={() => {
                        onClose();
                        item.action();
                      }}
                      className="group flex items-center gap-3 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-900 hover:text-[#094BC4] active:scale-98 transition-all cursor-pointer text-center md:text-right"
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-[#094BC4] opacity-0 group-hover:opacity-100 transition-opacity hidden md:inline-block"></span>
                      <span>{item.label}</span>
                    </motion.button>
                  ))}
                </nav>
              </div>

            </div>
          </main>

          {/* Bottom Footer Section */}
          <footer className="w-full max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 pb-6 sm:pb-8 pt-3 border-t border-zinc-100">
            <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between gap-4 text-center sm:text-left">
              
              {/* Bottom Left: General Inquiries with Brand Blue link */}
              <div className="space-y-0.5 select-text">
                <span className="text-[11px] sm:text-xs text-zinc-500 font-medium block">
                  General Inquiries:
                </span>
                <a
                  href="mailto:contact@washbar.ng"
                  className="text-xs sm:text-sm font-bold text-[#094BC4] hover:text-[#073ca1] transition-colors inline-block"
                >
                  contact@washbar.ng
                </a>
              </div>

              {/* Bottom Right: Social Links with Brand Blue hover */}
              <div className="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm font-bold text-zinc-800">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#094BC4] transition-colors"
                >
                  Instagram
                </a>
                <a
                  href="https://wa.me/2349079535884"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#094BC4] transition-colors"
                >
                  WhatsApp Care
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#094BC4] transition-colors"
                >
                  LinkedIn
                </a>
              </div>

            </div>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
