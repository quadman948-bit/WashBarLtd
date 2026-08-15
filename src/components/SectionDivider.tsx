import React from 'react';
import { motion } from 'motion/react';

export const SectionDivider: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="relative w-full bg-zinc-950 overflow-hidden z-20 py-7 sm:py-9 select-none pointer-events-none"
    >
      {/* Ambient Brand Blue Glow Flare */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-3/4 max-w-2xl h-10 sm:h-12 bg-gradient-to-r from-transparent via-[#094BC4]/25 to-transparent blur-xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 xl:px-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-center gap-3 sm:gap-4"
        >
          {/* Left Fading Guideline */}
          <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-zinc-800/80 to-zinc-700" />

          {/* Left Micro Accent Point */}
          <div className="w-1.5 h-1.5 rounded-full bg-[#094BC4]/40 border border-[#094BC4]/30" />

          {/* Center Brand Accent Pill / Transition Bar */}
          <div className="relative">
            <div className="w-24 sm:w-36 md:w-44 h-1.5 sm:h-2 rounded-full bg-gradient-to-r from-[#094BC4] via-[#2563EB] to-[#094BC4] shadow-[0_0_18px_rgba(9,75,196,0.65)] border border-blue-400/30" />
            {/* Top Gloss Highlight */}
            <div className="absolute top-0 inset-x-2 h-[1px] bg-white/40 rounded-full" />
          </div>

          {/* Right Micro Accent Point */}
          <div className="w-1.5 h-1.5 rounded-full bg-[#094BC4]/40 border border-[#094BC4]/30" />

          {/* Right Fading Guideline */}
          <div className="flex-1 h-[1px] bg-gradient-to-r from-zinc-700 via-zinc-800/80 to-transparent" />
        </motion.div>
      </div>
    </div>
  );
};
