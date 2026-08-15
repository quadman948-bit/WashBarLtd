import React from 'react';
import { motion } from 'motion/react';

interface WhyChooseUsSectionProps {
  onGetStarted?: () => void;
}

export const WhyChooseUsSection: React.FC<WhyChooseUsSectionProps> = ({ onGetStarted }) => {
  return (
    <motion.section
      id="why-choose-us"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full bg-white text-zinc-950 px-5 sm:px-8 lg:px-16 xl:px-24 py-10 sm:py-14 z-20 border-t border-zinc-100 selection:bg-[#094BC4] selection:text-white"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Top Header Tag & Line Divider */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-full mb-6 sm:mb-8"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2.5 h-2.5 rounded-[2px] bg-[#094BC4] inline-block flex-shrink-0" />
            <span className="text-xs sm:text-[13px] font-semibold tracking-tight text-zinc-900">
              Why Choose Us
            </span>
          </div>

          <div className="relative w-full h-[1px] bg-zinc-200">
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: '6rem' }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-0 top-0 h-[2px] bg-[#094BC4]" 
            />
          </div>
        </motion.div>

        {/* Section Heading & Subtitle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 sm:gap-6 mb-8 sm:mb-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="text-2xl sm:text-3xl lg:text-[36px] xl:text-[40px] font-bold text-zinc-950 tracking-tight leading-[1.18] max-w-2xl"
          >
            Your clothes, our care—the perfect match
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-[13px] text-zinc-600 leading-relaxed max-w-sm lg:text-right"
          >
            Choose us for professional cleaning, reliable pickup, and a fresh finish every time.
          </motion.p>
        </div>

        {/* 3-Column Card Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          
          {/* Card 1: Left Dark Photo Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-2 lg:col-span-4 relative rounded-3xl overflow-hidden shadow-lg border border-zinc-200/80 bg-zinc-900 min-h-[380px] sm:min-h-[420px] flex flex-col justify-end p-6 sm:p-7 group"
          >
            <img
              src="https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=800&q=80"
              alt="Person in front of modern laundry machines"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent pointer-events-none" />

            <div className="relative z-10 space-y-4">
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-snug">
                Your clothes deserve the best.
              </h3>
              <motion.button
                id="why-choose-us-get-started-btn"
                onClick={onGetStarted}
                whileHover={{ scale: 1.04, backgroundColor: '#073ca1' }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="px-6 py-2.5 rounded-full bg-[#094BC4] text-white font-bold text-xs sm:text-sm tracking-tight shadow-md hover:shadow-xl hover:shadow-[#094BC4]/30 transition-all cursor-pointer inline-flex items-center justify-center border border-blue-400/20"
              >
                Get Started
              </motion.button>
            </div>
          </motion.div>

          {/* Card 2: Center "Our mission" & 10K+ Happy Customers */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 rounded-3xl bg-[#F8FAFC] border border-zinc-200/70 p-6 sm:p-8 flex flex-col justify-between min-h-[340px] sm:min-h-[420px] shadow-sm hover:shadow-md transition-all"
          >
            <div className="space-y-3">
              <h3 className="text-xl sm:text-2xl font-bold text-zinc-950 tracking-tight">
                Our mission
              </h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                We provide expert laundry services that save your time and keep your clothes looking their best versions.
              </p>
            </div>

            <div className="space-y-3 pt-6">
              <span className="text-xs sm:text-sm font-bold text-zinc-900 block tracking-tight">
                Join over 10K happy customers
              </span>
              <div className="flex items-center -space-x-2 overflow-hidden">
                <img
                  className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover"
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
                  alt="Customer"
                  referrerPolicy="no-referrer"
                />
                <img
                  className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover"
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80"
                  alt="Customer"
                  referrerPolicy="no-referrer"
                />
                <img
                  className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover"
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80"
                  alt="Customer"
                  referrerPolicy="no-referrer"
                />
                <img
                  className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover"
                  src="https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=100&q=80"
                  alt="Customer"
                  referrerPolicy="no-referrer"
                />
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#094BC4] ring-2 ring-white text-[11px] font-bold text-white shadow-xs">
                  10K+
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Right "96%" & "Our vision" */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 rounded-3xl bg-[#F8FAFC] border border-zinc-200/70 p-6 sm:p-8 flex flex-col justify-between min-h-[340px] sm:min-h-[420px] shadow-sm hover:shadow-md transition-all"
          >
            <div className="space-y-1.5">
              <span className="text-4xl sm:text-5xl font-extrabold text-[#094BC4] tracking-tight block">
                96%
              </span>
              <p className="text-sm sm:text-base font-bold text-zinc-900 tracking-tight">
                Clean made convenient
              </p>
            </div>

            <div className="space-y-2 pt-6">
              <h3 className="text-xl sm:text-2xl font-bold text-zinc-950 tracking-tight">
                Our vision
              </h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                To create a cleaner, fresher world by redefining laundry care with convenience, standard, and quality.
              </p>
            </div>
          </motion.div>

        </div>

      </div>
    </motion.section>
  );
};
