import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Quote, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

interface TestimonialItem {
  id: string;
  type: 'image' | 'quote';
  name: string;
  role: string;
  company?: string;
  text?: string;
  image?: string;
  avatar?: string;
  service?: string;
}

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials: TestimonialItem[] = [
    {
      id: 'test-1',
      type: 'image',
      name: 'David Miller',
      role: 'Business Owner',
      company: 'Miller Studio',
      image: 'https://images.unsplash.com/photo-1578758837674-93ed0ab5fbab?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGJ1c2luZXNzJTIwbWFuJTIwYmxhY2t8ZW58MHx8MHx8fDA%3D',
      service: 'Wash & Fold / Dry Cleaning',
    },
    {
      id: 'test-2',
      type: 'quote',
      name: 'John Davidson',
      role: 'CEO',
      company: 'Apex Design',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      text: 'Working with WashBar was one of our best decisions. Surely they transformed our laundry experience with a reliable, high quality service that truly reflects their care.',
      service: 'Ironing & Pressing',
    },
    {
      id: 'test-3',
      type: 'image',
      name: 'Ryan Thompson',
      role: 'Business Owner',
      company: 'Thompson Hospitality',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80',
      service: 'Commercial Linen Care',
    },
    {
      id: 'test-4',
      type: 'quote',
      name: 'Sarah Jenkins',
      role: 'Operations Director',
      company: 'Luxe Stay Suites',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      text: 'Choosing WashBar gave our boutique suites peace of mind. Every delivery arrives neatly packaged, pristine, and perfectly on schedule.',
      service: 'Bedding Care & Laundry',
    },
    {
      id: 'test-5',
      type: 'image',
      name: 'Elena Rostova',
      role: 'Fashion Stylist',
      company: 'Atelier Studio',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80',
      service: 'Delicate Garments & Silk',
    },
    {
      id: 'test-6',
      type: 'quote',
      name: 'Michael Chang',
      role: 'Creative Director',
      company: 'Mono Agency',
      avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&q=80',
      text: 'The convenience of doorstep pickup combined with spotless sneaker and suit restoration is unmatched. I recommend them to everyone.',
      service: 'Sneakers Cleaning & Pressing',
    },
  ];

  const totalCards = testimonials.length;
  const maxSlide = Math.max(0, totalCards - 1);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : maxSlide));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < maxSlide ? prev + 1 : 0));
  };

  return (
    <motion.section
      id="testimonials"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full bg-white text-zinc-950 px-5 sm:px-8 lg:px-16 xl:px-24 py-12 sm:py-16 z-20 border-t border-zinc-100 selection:bg-[#094BC4] selection:text-white"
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
              Testimonials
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

        {/* Section Heading, ©2026 Brand Stamp & Prev/Next Controls matching provided layout */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-1"
          >
            <h2 className="text-4xl sm:text-5xl lg:text-[56px] font-bold text-zinc-950 tracking-tight leading-none">
              Feedback
            </h2>
            <span className="text-sm font-bold text-[#094BC4] tracking-tight block pt-1">
              ©2026
            </span>
          </motion.div>

          {/* Prev / Next Controls matching reference */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-5 sm:gap-6 self-end sm:self-auto"
          >
            <motion.button
              id="testimonials-prev-btn"
              onClick={handlePrev}
              whileHover={{ scale: 1.05, x: -2 }}
              whileTap={{ scale: 0.95 }}
              className="text-xs sm:text-sm font-semibold text-zinc-600 hover:text-zinc-950 active:text-[#094BC4] transition-colors cursor-pointer flex items-center gap-1 group select-none py-1"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={15} className="group-hover:-translate-x-0.5 transition-transform" />
              <span>Prev</span>
            </motion.button>
            <motion.button
              id="testimonials-next-btn"
              onClick={handleNext}
              whileHover={{ scale: 1.05, x: 2 }}
              whileTap={{ scale: 0.95 }}
              className="text-xs sm:text-sm font-semibold text-[#094BC4] hover:text-[#073ca1] active:text-[#052f80] transition-colors cursor-pointer flex items-center gap-1 group select-none py-1"
              aria-label="Next testimonial"
            >
              <span>Next</span>
              <ChevronRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
            </motion.button>
          </motion.div>
        </div>

        {/* Carousel / Cards Track */}
        <div className="relative w-full overflow-hidden pb-2">
          <motion.div
            className="flex gap-4 sm:gap-5 items-stretch transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              transform: `translateX(-${currentIndex * 280}px)`,
            }}
          >
            {testimonials.map((item, idx) => {
              if (item.type === 'image') {
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className="flex-shrink-0 w-[270px] sm:w-[290px] md:w-[310px] relative rounded-3xl overflow-hidden shadow-sm hover:shadow-md bg-zinc-950 text-white min-h-[310px] sm:min-h-[340px] flex flex-col justify-between p-5 sm:p-6 border border-zinc-200/80 group select-none cursor-default"
                  >
                    {/* Background Image with Dark Vignette */}
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-90"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/20 pointer-events-none" />

                    {/* Top Accent Icon Badge matching the visual motif */}
                    <div className="relative z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 text-[#094BC4] flex items-center justify-center shadow-md group-hover:scale-105 transition-all">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#094BC4]" />
                    </div>

                    {/* Bottom Details */}
                    <div className="relative z-10 space-y-0.5">
                      <h4 className="text-base sm:text-lg font-bold tracking-tight text-white">
                        {item.name}
                      </h4>
                      <p className="text-xs text-zinc-300 font-medium">
                        {item.role}
                      </p>
                    </div>
                  </motion.div>
                );
              }

              // Quote Card
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="flex-shrink-0 w-[280px] sm:w-[310px] md:w-[330px] rounded-3xl bg-[#F8FAFC] border border-zinc-200/80 p-5 sm:p-6 flex flex-col justify-between min-h-[310px] sm:min-h-[340px] shadow-xs hover:shadow-md transition-all group select-none"
                >
                  {/* Top Quote Icon Accent */}
                  <div>
                    <div className="text-zinc-300 group-hover:text-[#094BC4]/40 transition-colors">
                      <Quote size={28} className="fill-current rotate-180" />
                    </div>
                    {/* Quote Text */}
                    <p className="text-xs sm:text-[13px] text-zinc-700 leading-relaxed mt-3 font-normal">
                      {item.text}
                    </p>
                  </div>

                  {/* Customer Avatar & Role */}
                  <div className="flex items-center gap-3 pt-4 border-t border-zinc-200/60 mt-4">
                    {item.avatar && (
                      <div className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-white shadow-xs flex-shrink-0 bg-zinc-200">
                        <img
                          src={item.avatar}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-zinc-950 tracking-tight">
                        {item.name}
                      </h4>
                      <p className="text-[11px] text-zinc-500 font-medium">
                        {item.role}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Carousel Pagination Dots */}
        <div className="flex items-center justify-center gap-1.5 mt-6 sm:mt-8">
          {testimonials.map((_, dotIdx) => (
            <button
              key={dotIdx}
              onClick={() => setCurrentIndex(dotIdx)}
              aria-label={`Go to slide ${dotIdx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                currentIndex === dotIdx
                  ? 'w-6 bg-[#094BC4]'
                  : 'w-1.5 bg-zinc-300 hover:bg-zinc-400'
              }`}
            />
          ))}
        </div>

      </div>
    </motion.section>
  );
};
