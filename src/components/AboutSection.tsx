import React from 'react';
import { motion } from 'motion/react';
import { Star, Zap } from 'lucide-react';

interface AboutSectionProps {
  onContact?: () => void;
  onOpenAboutModal?: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onContact, onOpenAboutModal }) => {
  const handleCTA = () => {
    if (onContact) {
      onContact();
    } else if (onOpenAboutModal) {
      onOpenAboutModal();
    }
  };
  return (
    <motion.section 
      id="about" 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full bg-white text-zinc-950 px-5 sm:px-8 lg:px-16 xl:px-24 py-10 sm:py-16 z-20 border-t border-zinc-100 selection:bg-[#094BC4] selection:text-white"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Top Header Tag & Line Divider */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-full mb-8 sm:mb-10"
        >
          <div className="flex items-center gap-2 mb-2.5">
            <span className="w-2.5 h-2.5 rounded-[2px] bg-[#094BC4] inline-block flex-shrink-0" />
            <span className="text-xs sm:text-sm font-semibold tracking-tight text-zinc-900">
              About
            </span>
          </div>
          
          {/* Subtle Horizontal Divider with darker lead accent */}
          <div className="relative w-full h-[1px] bg-zinc-200">
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: '8rem' }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-0 top-0 h-[2px] bg-zinc-400" 
            />
          </div>
        </motion.div>

        {/* Main Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Stylized 3-Circle Stack with Laundry Image */}
          <div className="lg:col-span-4 flex justify-center lg:justify-start">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center select-none"
            >
              {/* Top Circle: Brand Royal Blue */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-[#094BC4] shadow-sm" 
              />
              
              {/* Middle Circle: Deep Black/Navy (Overlapping) */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-zinc-950 shadow-md -mt-14 sm:-mt-18 z-10" 
              />
              
              {/* Bottom Circle: Fresh Laundry Care Specialist / Folded Clean Linen Photo */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden shadow-lg border-4 border-white -mt-14 sm:-mt-18 z-20 bg-sky-100"
              >
                <img
                  src="https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=600&q=80"
                  alt="Laundry specialist with crisp freshly laundered linens"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </motion.div>
            </motion.div>
          </div>

          {/* Right Column: Hero Headline, Description, Button, and Key Metrics */}
          <div className="lg:col-span-8 flex flex-col space-y-5 sm:space-y-6">
            
            {/* Main Headline */}
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="text-2xl sm:text-3xl lg:text-[36px] xl:text-[40px] font-bold text-zinc-950 tracking-tight leading-[1.2] max-w-3xl"
            >
              We’re more than just a laundry service we’re your trusted care partner, with reliable on-time delivery, professional handling, and modern technology.
            </motion.h2>

            {/* Description Copy */}
            <motion.p 
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm md:text-[15px] text-zinc-600 leading-relaxed max-w-2xl"
            >
              We’re redefining the way people do laundry. From easy online booking to doorstep delivery, we handle every detail with care and efficiency. Our mission is simple.
            </motion.p>

            {/* About Us Action Button */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.button
                id="about-section-cta-btn"
                onClick={handleCTA}
                whileHover={{ scale: 1.04, backgroundColor: '#073ca1' }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="px-6 py-2.5 sm:py-3 rounded-full bg-[#094BC4] text-white font-bold text-xs sm:text-sm tracking-tight shadow-md hover:shadow-xl hover:shadow-[#094BC4]/30 transition-all cursor-pointer inline-flex items-center justify-center border border-blue-400/20"
              >
                Let's Get Started
              </motion.button>
            </motion.div>

            {/* Key Metrics / Review Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 pt-2 max-w-2xl">
              
              {/* Metric 1: Client Reviews */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col"
              >
                {/* Header with Star Badge */}
                <div className="flex items-center justify-between pb-1.5">
                  <span className="text-xs sm:text-[13px] font-medium text-zinc-800 tracking-tight">
                    Client reviews
                  </span>
                  <div className="w-5 h-5 rounded-[4px] bg-zinc-950 text-white flex items-center justify-center">
                    <Star size={11} className="fill-white" />
                  </div>
                </div>

                {/* Thin divider */}
                <div className="w-full h-[1px] bg-zinc-200 my-1.5" />

                {/* Big Stat */}
                <span className="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight mt-0.5">
                  4.9
                </span>

                {/* Stat Description */}
                <p className="text-xs text-zinc-600 leading-relaxed mt-1.5">
                  Our clients love the freshness, care we bring to every wash — their words say it all.
                </p>
              </motion.div>

              {/* Metric 2: Fast Delivery */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col"
              >
                {/* Header with Lightning Badge */}
                <div className="flex items-center justify-between pb-1.5">
                  <span className="text-xs sm:text-[13px] font-medium text-zinc-800 tracking-tight">
                    Fast delivery
                  </span>
                  <div className="w-5 h-5 rounded-[4px] bg-zinc-950 text-white flex items-center justify-center">
                    <Zap size={11} className="fill-white" />
                  </div>
                </div>

                {/* Thin divider */}
                <div className="w-full h-[1px] bg-zinc-200 my-1.5" />

                {/* Big Stat */}
                <span className="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight mt-0.5">
                  1.K+
                </span>

                {/* Stat Description */}
                <p className="text-xs text-zinc-600 leading-relaxed mt-1.5">
                  We ensure your clothes are delivered spotless, neatly packed, and right on time.
                </p>
              </motion.div>

            </div>

          </div>

        </div>

      </div>
    </motion.section>
  );
};
