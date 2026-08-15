import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface HeroOfferCTAProps {
  onClaimOffer: () => void;
}

export const HeroOfferCTA: React.FC<HeroOfferCTAProps> = ({ onClaimOffer }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-[380px] sm:max-w-[420px] text-left select-none space-y-4"
    >
      {/* Hero Title & Description */}
      <div className="space-y-2">
        <h2 className="text-2xl sm:text-3xl md:text-[34px] font-bold text-white tracking-tight leading-[1.2] drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">
          WashBar makes managing your daily garment care effortless.
        </h2>
      </div>

      {/* Primary Brand Blue CTA Button */}
      <div className="space-y-3 pt-1">
        <motion.button
          id="hero-enjoy-offer-btn"
          whileHover={{ scale: 1.04, backgroundColor: '#073ca1' }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          onClick={onClaimOffer}
          className="w-full sm:w-auto px-6 sm:px-7 py-3.5 rounded-2xl bg-[#094BC4] text-white font-bold text-sm sm:text-base tracking-tight shadow-[0_12px_28px_rgba(9,75,196,0.45)] hover:shadow-[0_16px_36px_rgba(9,75,196,0.65)] flex items-center justify-center gap-2.5 transition-all cursor-pointer group border border-blue-400/30"
        >
          <span>Enjoy 50% Launch Offer</span>
          <ArrowRight size={17} className="group-hover:translate-x-1.5 transition-transform duration-200" />
        </motion.button>

        {/* Offer Subtext directly from the brand flyer in pure white and brand blue */}
        <div className="space-y-1">
          <p className="text-[12px] sm:text-[13px] font-medium text-white/95 flex items-center gap-1.5 drop-shadow-sm">
            <CheckCircle2 size={14} className="text-[#3884FF] flex-shrink-0" />
            <span>50% discount for all new customers on first service</span>
          </p>
          <p className="text-[11px] sm:text-[12px] text-white/80 font-normal">
            Free pick-up and fast delivery right to your doorstep.
          </p>
        </div>
      </div>
    </motion.div>
  );
};
