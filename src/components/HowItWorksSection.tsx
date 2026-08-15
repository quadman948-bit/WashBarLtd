import React from 'react';
import { motion } from 'motion/react';

interface HowItWorksSectionProps {
  onBookPickup?: () => void;
}

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({ onBookPickup }) => {
  const steps = [
    {
      number: '01',
      title: 'Book your pickup',
      description: 'We ensure a seamless experience from pickup to delivery.',
    },
    {
      number: '02',
      title: 'Premium wash care',
      description: 'Experience the ultimate in fabric care with our Premium Wash service.',
    },
    {
      number: '03',
      title: 'Delivered to your door',
      description: 'Our delivery team brings freshness to your door, so you can focus on what matters.',
    },
    {
      number: '04',
      title: 'We Collect Your Laundry',
      description: 'We pick up your laundry when it suits you, easy, and always on schedule.',
    },
  ];

  return (
    <motion.section
      id="how-it-works"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full bg-white text-zinc-950 px-5 sm:px-8 lg:px-16 xl:px-24 py-8 sm:py-12 z-20 border-t border-zinc-100 selection:bg-[#094BC4] selection:text-white"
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
              How It Works
            </span>
          </div>

          {/* Subtle Horizontal Divider with darker lead accent */}
          <div className="relative w-full h-[1px] bg-zinc-200">
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: '6rem' }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-0 top-0 h-[2px] bg-zinc-400" 
            />
          </div>
        </motion.div>

        {/* Section Heading & Subtitle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 sm:gap-5 mb-6 sm:mb-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="text-xl sm:text-2xl lg:text-[30px] xl:text-[34px] font-bold text-zinc-950 tracking-tight leading-[1.2] max-w-xl"
          >
            From pickup to delivery we make laundry care easy
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-[13px] text-zinc-600 leading-relaxed max-w-sm lg:text-right"
          >
            Our process is designed to make laundry effortless. Simply schedule a pickup and let us handle your clothes.
          </motion.p>
        </div>

        {/* 3-Column Interactive Step Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
          
          {/* Left Column: Steps 01 & 02 */}
          <div className="lg:col-span-4 flex flex-col gap-4 sm:gap-5 justify-between">
            {/* Step 01 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3 }}
              className="p-4 sm:p-5 rounded-2xl bg-[#F8FAFC] border border-zinc-200/70 hover:border-[#094BC4]/40 hover:shadow-md transition-all flex flex-col justify-between h-full min-h-[135px] sm:min-h-[145px] group cursor-default"
            >
              <span className="text-2xl sm:text-3xl font-extrabold text-[#094BC4] tracking-tight group-hover:scale-105 transition-transform origin-left">
                {steps[0].number}
              </span>
              <div className="space-y-0.5 mt-2.5 sm:mt-3">
                <h3 className="text-sm sm:text-base font-bold text-zinc-900 tracking-tight">
                  {steps[0].title}
                </h3>
                <p className="text-xs text-zinc-600 leading-normal">
                  {steps[0].description}
                </p>
              </div>
            </motion.div>

            {/* Step 02 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3 }}
              className="p-4 sm:p-5 rounded-2xl bg-[#F8FAFC] border border-zinc-200/70 hover:border-[#094BC4]/40 hover:shadow-md transition-all flex flex-col justify-between h-full min-h-[135px] sm:min-h-[145px] group cursor-default"
            >
              <span className="text-2xl sm:text-3xl font-extrabold text-[#094BC4] tracking-tight group-hover:scale-105 transition-transform origin-left">
                {steps[1].number}
              </span>
              <div className="space-y-0.5 mt-2.5 sm:mt-3">
                <h3 className="text-sm sm:text-base font-bold text-zinc-900 tracking-tight">
                  {steps[1].title}
                </h3>
                <p className="text-xs text-zinc-600 leading-normal">
                  {steps[1].description}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Center Column: Doorstep Handover Photo with Glass Review Floating Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-2 lg:col-span-4 relative rounded-2xl overflow-hidden shadow-md border border-zinc-200/80 bg-zinc-900 min-h-[290px] sm:min-h-[320px] lg:min-h-[310px] flex flex-col justify-end group"
          >
            {/* Background Image: Courier Doorstep Delivery */}
            <img
              src="https://media.istockphoto.com/id/1132394825/photo/beautiful-thoughtful-woman-looking-away-while-delivering-dry-cleaned-clothes.webp?a=1&b=1&s=612x612&w=0&k=20&c=nDdEbMwuY9ZBL-036hllqkFBpVOnZrCYcz4FjF_QGLo="
              alt="Courier delivering freshly packaged laundry to customer at doorstep"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
            />
            {/* Subtle contrast gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

            {/* Floating Review & Growth Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 m-2.5 sm:m-3 p-3 rounded-xl bg-white/95 backdrop-blur-md border border-white/80 shadow-lg space-y-2"
            >
              {/* Profile Row */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <div className="w-6 h-6 rounded-full overflow-hidden border border-zinc-200 bg-zinc-100 flex-shrink-0">
                    <img
                      src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80"
                      alt="Verified user"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="text-[11px] font-bold text-zinc-900">@washbar</span>
                </div>
                <span className="text-[9px] font-semibold uppercase tracking-wider text-[#094BC4] bg-[#094BC4]/10 px-2 py-0.5 rounded-full">
                  Verified Care
                </span>
              </div>

              {/* Stats & Sparkline Graph */}
              <div className="flex items-end justify-between pt-0.5">
                {/* Reviews Avatar Stack */}
                <div className="space-y-0.5">
                  <div className="flex -space-x-1 overflow-hidden">
                    <img
                      className="inline-block h-4.5 w-4.5 rounded-full ring-1.5 ring-white object-cover"
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=60&q=80"
                      alt="Customer"
                      referrerPolicy="no-referrer"
                    />
                    <img
                      className="inline-block h-4.5 w-4.5 rounded-full ring-1.5 ring-white object-cover"
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=60&q=80"
                      alt="Customer"
                      referrerPolicy="no-referrer"
                    />
                    <img
                      className="inline-block h-4.5 w-4.5 rounded-full ring-1.5 ring-white object-cover"
                      src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=60&q=80"
                      alt="Customer"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <p className="text-[10px] font-bold text-zinc-800">
                    120+ Reviews
                  </p>
                </div>

                {/* Dynamic Trend Wave / Sparkline */}
                <div className="w-20 sm:w-24 h-6">
                  <svg viewBox="0 0 100 30" className="w-full h-full overflow-visible">
                    <defs>
                      <linearGradient id="sparklineGradRefined" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#094BC4" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#094BC4" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 0,25 Q 15,22 30,18 T 60,12 T 85,6 T 100,2 L 100,30 L 0,30 Z"
                      fill="url(#sparklineGradRefined)"
                    />
                    <path
                      d="M 0,25 Q 15,22 30,18 T 60,12 T 85,6 T 100,2"
                      fill="none"
                      stroke="#094BC4"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Steps 03 & 04 */}
          <div className="lg:col-span-4 flex flex-col gap-4 sm:gap-5 justify-between">
            {/* Step 03 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3 }}
              className="p-4 sm:p-5 rounded-2xl bg-[#F8FAFC] border border-zinc-200/70 hover:border-[#094BC4]/40 hover:shadow-md transition-all flex flex-col justify-between h-full min-h-[135px] sm:min-h-[145px] group cursor-default"
            >
              <span className="text-2xl sm:text-3xl font-extrabold text-[#094BC4] tracking-tight group-hover:scale-105 transition-transform origin-left">
                {steps[2].number}
              </span>
              <div className="space-y-0.5 mt-2.5 sm:mt-3">
                <h3 className="text-sm sm:text-base font-bold text-zinc-900 tracking-tight">
                  {steps[2].title}
                </h3>
                <p className="text-xs text-zinc-600 leading-normal">
                  {steps[2].description}
                </p>
              </div>
            </motion.div>

            {/* Step 04 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3 }}
              className="p-4 sm:p-5 rounded-2xl bg-[#F8FAFC] border border-zinc-200/70 hover:border-[#094BC4]/40 hover:shadow-md transition-all flex flex-col justify-between h-full min-h-[135px] sm:min-h-[145px] group cursor-default"
            >
              <span className="text-2xl sm:text-3xl font-extrabold text-[#094BC4] tracking-tight group-hover:scale-105 transition-transform origin-left">
                {steps[3].number}
              </span>
              <div className="space-y-0.5 mt-2.5 sm:mt-3">
                <h3 className="text-sm sm:text-base font-bold text-zinc-900 tracking-tight">
                  {steps[3].title}
                </h3>
                <p className="text-xs text-zinc-600 leading-normal">
                  {steps[3].description}
                </p>
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </motion.section>
  );
};
