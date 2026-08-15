import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface ServicesSectionProps {
  onContact?: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onContact,
}) => {
  const servicesList = [
    {
      id: 'ironing-pressing',
      title: 'Ironing / Pressing',
      description: 'Precision steam pressing and hand finishing for crisp, wrinkle-free garments.',
      image: 'https://plus.unsplash.com/premium_photo-1678218580850-15c50b9f3525?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aXJvbmluZyUyMGNsb3RoZXN8ZW58MHx8MHx8fDA%3D',
      alt: 'Crisp steamed and pressed garments on wooden hangers',
      isFullWidth: true,
    },
    {
      id: 'laundry-dry-cleaning',
      title: 'Laundry & Dry-cleaning',
      description: 'Specialized eco-friendly fabric care for suits, delicates, and everyday wear.',
      image: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=1000&q=80',
      alt: 'Modern dry-cleaning and high-grade laundry facility',
      isFullWidth: false,
    },
    {
      id: 'stain-removal',
      title: 'Stain Removal',
      description: 'Targeted pre-treatment for tough spots while protecting fabric colors and fibers.',
      image: 'https://plus.unsplash.com/premium_photo-1678304223767-b9aa73c1e147?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGNsb3RoZXMlMjBzdGFpbiUyMHJlbW92YWx8ZW58MHx8MHx8fDA%3D',
      alt: 'Targeted eco-solvent stain treatment on delicate fabrics',
      isFullWidth: false,
    },
    {
      id: 'wash-fold',
      title: 'Wash & Fold',
      description: 'Sorted, washed, conditioned, and neatly folded ready for your wardrobe.',
      image: 'https://images.unsplash.com/photo-1635274605638-d44babc08a4f?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y2xvdGhlcyUyMHdhc2glMjBhbmQlMjBmb2xkfGVufDB8fDB8fHww',
      alt: 'Neatly folded, crisp fresh laundry in woven basket',
      isFullWidth: false,
    },
    {
      id: 'shoes-sneakers-cleaning',
      title: 'Shoes / Sneakers Cleaning',
      description: "Deep hand-cleaning and detailing to restore your footwear's original look.",
      image: 'https://media.istockphoto.com/id/673450178/photo/old-shoemaker-is-polishing-a-shoe.webp?a=1&b=1&s=612x612&w=0&k=20&c=CEp_dTqP1L5ck-9RC7V41UIlkRKbSZbv5YKjmxW6DSw=',
      alt: 'Spotless deep-cleaned white sneakers and footwear care',
      isFullWidth: false,
    },
    {
      id: 'pickup-delivery',
      title: 'Pickup & Delivery',
      description: 'Convenient doorstep collection and on-time return scheduled around your day.',
      image: 'https://images.unsplash.com/photo-1520434901111-8e9bcb42c628?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGxhdW5kcnklMjBQaWNrdXAlMjAlMjYlMjBEZWxpdmVyeXxlbnwwfHwwfHx8MA%3D%3D',
      alt: 'Doorstep laundry package box ready for delivery',
      isFullWidth: true,
    },
  ];

  return (
    <motion.section
      id="services"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full bg-zinc-950 text-white px-5 sm:px-8 lg:px-16 xl:px-24 py-12 sm:py-16 lg:py-20 z-20 border-t border-zinc-800/80 selection:bg-[#094BC4] selection:text-white"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Top Header Row: Title & Subtitle + Main Section CTA */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8 sm:mb-10">
          
          {/* Left: Services Title with Superscript Counter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-start"
          >
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white flex items-start gap-1">
              Services
              <span className="text-xs sm:text-sm font-semibold text-[#3884FF] mt-1.5 sm:mt-2">
                ({servicesList.length})
              </span>
            </h2>
          </motion.div>

          {/* Right: Explanatory Copy + Main Section CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:items-end gap-3.5"
          >
            <p className="text-xs sm:text-sm text-zinc-400 max-w-xs sm:max-w-sm sm:text-right leading-relaxed">
              From daily wear to delicate fabrics and footwear, every piece is handled with expert care to ensure perfection.
            </p>
            
            <motion.button
              id="schedule-service-btn"
              onClick={onContact}
              whileHover={{ scale: 1.04, backgroundColor: '#073ca1' }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="px-5 py-2.5 rounded-full bg-[#094BC4] text-white font-bold text-xs sm:text-sm transition-all cursor-pointer shadow-lg shadow-[#094BC4]/25 hover:shadow-[#094BC4]/40 w-fit border border-blue-400/20 inline-flex items-center gap-1.5"
            >
              <span>Schedule a Service</span>
              <ArrowRight size={14} />
            </motion.button>
          </motion.div>

        </div>

        {/* Services Bento Grid: Unobstructed Images with Clean Dedicated Text Underneath */}
        <div className="flex flex-col gap-4 sm:gap-6">
          
          {/* 1. Top Full-Width Card: Ironing / Pressing */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="w-full rounded-2xl sm:rounded-3xl bg-zinc-900/90 border border-zinc-800/80 p-3 sm:p-4 md:p-5 flex flex-col gap-3 sm:gap-4 shadow-xl group hover:border-zinc-700/80 transition-colors"
          >
            {/* Image Container (100% Unobstructed) */}
            <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] md:aspect-[24/9] rounded-xl sm:rounded-2xl overflow-hidden bg-zinc-800">
              <img
                src={servicesList[0].image}
                alt={servicesList[0].alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>

            {/* Content Area Below Image */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4 px-1 pb-1">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#094BC4] inline-block flex-shrink-0" />
                <h3 className="text-sm sm:text-base md:text-lg font-bold tracking-tight text-white">
                  {servicesList[0].title}
                </h3>
              </div>
              <p className="text-xs sm:text-[13px] text-zinc-400 leading-normal max-w-xl">
                {servicesList[0].description}
              </p>
            </div>
          </motion.div>

          {/* Row 2: 2-Column Grid (Laundry & Dry-cleaning & Stain Removal) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            
            {/* 2. Laundry & Dry-cleaning */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="w-full rounded-2xl sm:rounded-3xl bg-zinc-900/90 border border-zinc-800/80 p-3 sm:p-4 md:p-5 flex flex-col gap-3 shadow-xl group hover:border-zinc-700/80 transition-colors"
            >
              <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] md:aspect-[16/10] rounded-xl sm:rounded-2xl overflow-hidden bg-zinc-800">
                <img
                  src={servicesList[1].image}
                  alt={servicesList[1].alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>

              <div className="flex flex-col gap-1 px-1 pb-1">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#094BC4] inline-block flex-shrink-0" />
                  <h3 className="text-sm sm:text-base font-bold tracking-tight text-white">
                    {servicesList[1].title}
                  </h3>
                </div>
                <p className="text-xs sm:text-[13px] text-zinc-400 leading-normal">
                  {servicesList[1].description}
                </p>
              </div>
            </motion.div>

            {/* 3. Stain Removal */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="w-full rounded-2xl sm:rounded-3xl bg-zinc-900/90 border border-zinc-800/80 p-3 sm:p-4 md:p-5 flex flex-col gap-3 shadow-xl group hover:border-zinc-700/80 transition-colors"
            >
              <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] md:aspect-[16/10] rounded-xl sm:rounded-2xl overflow-hidden bg-zinc-800">
                <img
                  src={servicesList[2].image}
                  alt={servicesList[2].alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>

              <div className="flex flex-col gap-1 px-1 pb-1">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#094BC4] inline-block flex-shrink-0" />
                  <h3 className="text-sm sm:text-base font-bold tracking-tight text-white">
                    {servicesList[2].title}
                  </h3>
                </div>
                <p className="text-xs sm:text-[13px] text-zinc-400 leading-normal">
                  {servicesList[2].description}
                </p>
              </div>
            </motion.div>

          </div>

          {/* Row 3: 2-Column Grid (Wash & Fold & Shoes/Sneakers Cleaning) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            
            {/* 4. Wash & Fold */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="w-full rounded-2xl sm:rounded-3xl bg-zinc-900/90 border border-zinc-800/80 p-3 sm:p-4 md:p-5 flex flex-col gap-3 shadow-xl group hover:border-zinc-700/80 transition-colors"
            >
              <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] md:aspect-[16/10] rounded-xl sm:rounded-2xl overflow-hidden bg-zinc-800">
                <img
                  src={servicesList[3].image}
                  alt={servicesList[3].alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>

              <div className="flex flex-col gap-1 px-1 pb-1">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#094BC4] inline-block flex-shrink-0" />
                  <h3 className="text-sm sm:text-base font-bold tracking-tight text-white">
                    {servicesList[3].title}
                  </h3>
                </div>
                <p className="text-xs sm:text-[13px] text-zinc-400 leading-normal">
                  {servicesList[3].description}
                </p>
              </div>
            </motion.div>

            {/* 5. Shoes / Sneakers Cleaning */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="w-full rounded-2xl sm:rounded-3xl bg-zinc-900/90 border border-zinc-800/80 p-3 sm:p-4 md:p-5 flex flex-col gap-3 shadow-xl group hover:border-zinc-700/80 transition-colors"
            >
              <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] md:aspect-[16/10] rounded-xl sm:rounded-2xl overflow-hidden bg-zinc-800">
                <img
                  src={servicesList[4].image}
                  alt={servicesList[4].alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>

              <div className="flex flex-col gap-1 px-1 pb-1">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#094BC4] inline-block flex-shrink-0" />
                  <h3 className="text-sm sm:text-base font-bold tracking-tight text-white">
                    {servicesList[4].title}
                  </h3>
                </div>
                <p className="text-xs sm:text-[13px] text-zinc-400 leading-normal">
                  {servicesList[4].description}
                </p>
              </div>
            </motion.div>

          </div>

          {/* 6. Bottom Full-Width Card: Pickup & Delivery */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="w-full rounded-2xl sm:rounded-3xl bg-zinc-900/90 border border-zinc-800/80 p-3 sm:p-4 md:p-5 flex flex-col gap-3 sm:gap-4 shadow-xl group hover:border-zinc-700/80 transition-colors"
          >
            <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] md:aspect-[24/9] rounded-xl sm:rounded-2xl overflow-hidden bg-zinc-800">
              <img
                src={servicesList[5].image}
                alt={servicesList[5].alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4 px-1 pb-1">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#094BC4] inline-block flex-shrink-0" />
                <h3 className="text-sm sm:text-base md:text-lg font-bold tracking-tight text-white">
                  {servicesList[5].title}
                </h3>
              </div>
              <p className="text-xs sm:text-[13px] text-zinc-400 leading-normal max-w-xl">
                {servicesList[5].description}
              </p>
            </div>
          </motion.div>

        </div>

      </div>
    </motion.section>
  );
};


