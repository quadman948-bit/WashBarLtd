import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Phone, MapPin, MessageSquare } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onScrollToContact: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onScrollToContact,
  onScrollToSection,
}) => {
  const currentYear = 2026;

  const pageLinks = [
    { label: 'Home', action: () => onScrollToSection('hero') },
    { label: 'About', action: () => onScrollToSection('about') },
    { label: 'Services', action: () => onScrollToSection('services') },
    { label: 'How It Works', action: () => onScrollToSection('how-it-works') },
    { label: 'Why Choose Us', action: () => onScrollToSection('why-choose-us') },
    { label: 'Testimonials', action: () => onScrollToSection('testimonials') },
    { label: 'FAQ', action: () => onScrollToSection('faq') },
    { label: 'Contact', action: () => onScrollToSection('contact') },
  ];

  return (
    <motion.footer 
      id="footer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full bg-zinc-950 text-white overflow-hidden z-20 border-t border-zinc-900 selection:bg-[#094BC4] selection:text-white"
    >
      {/* Soapy Foam / Bubble Texture Overlay in Background */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none bg-cover bg-center mix-blend-screen"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=2000&q=80')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-950/95 to-zinc-950/90 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 xl:px-24 pt-14 sm:pt-16 pb-8 sm:pb-12">
        
        {/* Top Call to Action Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 sm:gap-10 pb-12 sm:pb-16">
          
          {/* Main CTA Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold text-white tracking-tight leading-[1.12]">
              Fresh, clean clothes
              <br />
              are just one click away.
            </h2>
          </motion.div>

          {/* Right Supporting Text & Action Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:items-start lg:items-end gap-5 max-w-md"
          >
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed lg:text-right">
              Experience the convenience of having your laundry expertly cleaned and delivered right to your door.
            </p>
            <motion.button
              id="footer-get-started-btn"
              onClick={onScrollToContact}
              whileHover={{ scale: 1.04, backgroundColor: '#073ca1' }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#094BC4] text-white font-bold text-sm sm:text-base transition-all duration-200 cursor-pointer shadow-xl shadow-[#094BC4]/35 hover:shadow-2xl hover:shadow-[#094BC4]/50 group border border-blue-400/30"
            >
              <span>Get Started</span>
              <ArrowUpRight size={17} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </motion.button>
          </motion.div>
        </div>

        {/* Divider Line */}
        <div className="w-full h-[1px] bg-zinc-800/90 mb-12 sm:mb-16" />

        {/* Main Footer Directory Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 mb-14 sm:mb-18">
          
          {/* Col 1: Brand & Tagline (5 cols on lg) */}
          <div className="lg:col-span-5 space-y-4">
            <BrandLogo
              theme="dark"
              size="md"
              onClick={() => onScrollToSection('hero')}
            />
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-sm pt-1">
              Reliable, efficient, and convenient — we’re your trusted partner for all things laundry.
            </p>
            
            {/* Quick Contact Action */}
            <div className="pt-2">
              <button
                onClick={onScrollToContact}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#094BC4] hover:text-[#3884FF] transition-colors cursor-pointer"
              >
                <MessageSquare size={13} />
                <span>Contact Support Desk</span>
              </button>
            </div>
          </div>

          {/* Col 2: Pages Navigation (3 cols on lg) */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-zinc-200">
              Pages
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-400">
              {pageLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={link.action}
                    className="hover:text-white transition-colors cursor-pointer text-left select-none"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact Info (4 cols on lg) */}
          <div className="lg:col-span-4 space-y-3.5">
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-zinc-200">
              Contact Info
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-zinc-400">
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="text-[#094BC4] flex-shrink-0 mt-0.5" />
                <span className="leading-snug text-zinc-300">22 Ifiok Ojuolape Street, Osapa London</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={15} className="text-[#094BC4] flex-shrink-0" />
                <span className="text-zinc-300 font-medium">09114441443</span>
              </li>
              <li className="flex items-center gap-2.5">
                <div className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" />
                <span className="text-emerald-400 text-xs font-semibold">WhatsApp: 09079535884</span>
              </li>
              <li className="pt-2">
                <motion.button
                  onClick={onScrollToContact}
                  whileHover={{ scale: 1.03, backgroundColor: '#094BC4', borderColor: 'rgba(59,130,246,0.5)' }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="w-full sm:w-auto py-2.5 px-6 rounded-xl bg-zinc-900 border border-zinc-700/80 text-xs font-semibold text-white transition-all text-center cursor-pointer shadow-sm hover:shadow-lg hover:shadow-[#094BC4]/25 inline-flex items-center justify-center"
                >
                  Book a Consultation
                </motion.button>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright Line */}
        <div className="pt-8 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            @{currentYear} <span className="text-[#094BC4] font-semibold">WashBar</span> All Rights Reserved
          </p>
          <div className="flex items-center gap-6">
            <button onClick={onScrollToContact} className="hover:text-zinc-300 transition-colors cursor-pointer">
              Privacy Policy
            </button>
            <button onClick={onScrollToContact} className="hover:text-zinc-300 transition-colors cursor-pointer">
              Terms of Service
            </button>
          </div>
        </div>

        {/* Giant Watermark Display Typography across bottom matching reference image */}
        <div className="w-full overflow-hidden select-none pointer-events-none pt-10 sm:pt-14 pb-2">
          <div className="text-center font-black tracking-tighter text-white/[0.07] text-[18vw] sm:text-[19vw] lg:text-[18vw] leading-[0.75] uppercase transition-colors">
            WashBar
          </div>
        </div>

      </div>
    </motion.footer>
  );
};
