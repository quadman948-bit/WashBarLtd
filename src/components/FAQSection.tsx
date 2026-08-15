import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, X } from 'lucide-react';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQSection: React.FC = () => {
  // State tracking open accordion item (or null if all closed)
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const faqs: FAQItem[] = [
    {
      id: 'faq-1',
      question: 'How do I schedule a laundry pickup?',
      answer:
        'Scheduling your laundry pickup is easy and hassle-free. Simply visit our website or app, choose a convenient date and time that fits your busy daily schedule, and provide your pickup address.',
    },
    {
      id: 'faq-2',
      question: 'What areas do you serve?',
      answer:
        'We currently serve the entire metropolitan area including downtown, residential districts, and surrounding suburbs. Enter your postal code at checkout or booking to confirm instant doorstep coverage.',
    },
    {
      id: 'faq-3',
      question: 'How long does the process take?',
      answer:
        'Our standard turnaround is 24 to 48 hours for standard Wash & Fold and Dry Cleaning. We also offer Same-Day and Express 12-Hour turnaround options if requested during scheduling.',
    },
    {
      id: 'faq-4',
      question: 'Do you use eco-friendly cleaning?',
      answer:
        'Yes! We strictly use biodegradable, hypoallergenic, and phosphate-free eco-detergents alongside high-efficiency steam systems that protect both your delicate fabrics and the environment.',
    },
    {
      id: 'faq-5',
      question: 'How do I pay for my laundry service?',
      answer:
        'We accept all major credit/debit cards (Visa, MasterCard, Amex), Apple Pay, Google Pay, and contactless online checkout. Your card is billed automatically once garments are weighed and inspected.',
    },
    {
      id: 'faq-6',
      question: 'Do you handle special items like suits, duvets, and sneakers?',
      answer:
        'Absolutely. Our certified garment masters specialize in high-end tailored suits, bulky comforters, silk drapery, and dedicated deep-clean sneaker restorations with custom fabric care tags.',
    },
  ];

  const toggleFAQ = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <motion.section
      id="faq"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full bg-zinc-950 text-white px-5 sm:px-8 lg:px-16 xl:px-24 py-12 sm:py-16 lg:py-20 z-20 border-t border-zinc-900 selection:bg-[#094BC4] selection:text-white"
    >
      {/* Subtle, thin horizontal transition divider */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-zinc-800/80 to-transparent pointer-events-none" />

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
            <span className="text-xs sm:text-[13px] font-semibold tracking-tight text-white">
              FAQ
            </span>
          </div>

          <div className="relative w-full h-[1px] bg-zinc-800">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '6rem' }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-0 top-0 h-[2px] bg-[#094BC4]"
            />
          </div>
        </motion.div>

        {/* Section Heading with Avatar Cluster & Subtitle */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 sm:gap-6 mb-10 sm:mb-12">
          
          {/* Main Display Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-1.5 max-w-2xl"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-bold text-white tracking-tight leading-[1.15]">
              Got questions?
            </h2>
            <div className="flex items-center flex-wrap gap-2.5 text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-bold text-white tracking-tight leading-[1.15]">
              <span>We’ve got</span>
              
              {/* Overlapping circular avatar cluster inside heading */}
              <span className="inline-flex items-center -space-x-2 align-middle mx-1 py-1">
                <img
                  className="inline-block h-8 w-8 sm:h-9 sm:w-9 lg:h-10 lg:w-10 rounded-full ring-2 ring-zinc-950 object-cover"
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
                  alt="Customer Support Specialist"
                  referrerPolicy="no-referrer"
                />
                <img
                  className="inline-block h-8 w-8 sm:h-9 sm:w-9 lg:h-10 lg:w-10 rounded-full ring-2 ring-zinc-950 object-cover"
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80"
                  alt="Laundry Care Lead"
                  referrerPolicy="no-referrer"
                />
                <img
                  className="inline-block h-8 w-8 sm:h-9 sm:w-9 lg:h-10 lg:w-10 rounded-full ring-2 ring-zinc-950 object-cover"
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80"
                  alt="Master Dry Cleaner"
                  referrerPolicy="no-referrer"
                />
              </span>

              <span>answers!</span>
            </div>
          </motion.div>

          {/* Right Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-sm md:text-[14px] text-zinc-400 max-w-sm lg:text-right leading-relaxed pt-1"
          >
            Laundry professionals committed to making your life easier—one wash at a time.
          </motion.p>
        </div>

        {/* 2-Column Content Layout: Left Accordion List + Right Image Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Accordion Items (7 cols on large screens) */}
          <div className="lg:col-span-7 flex flex-col divide-y divide-zinc-800/90 border-t border-b border-zinc-800/90">
            {faqs.map((faq, idx) => {
              const isOpen = openId === faq.id;

              return (
                <motion.div
                  key={faq.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="py-4 sm:py-4.5 group"
                >
                  {/* Accordion Question Row Button */}
                  <button
                    id={`faq-toggle-${faq.id}`}
                    onClick={() => toggleFAQ(faq.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between text-left gap-4 cursor-pointer select-none transition-colors"
                  >
                    <span className="text-sm sm:text-base md:text-[16px] font-semibold text-white group-hover:text-zinc-200 tracking-tight flex items-start gap-1.5">
                      <span className="text-zinc-400 font-bold">Q.</span>
                      <span>{faq.question}</span>
                    </span>

                    {/* Circular toggle icon button */}
                    <div
                      className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                        isOpen
                          ? 'bg-[#094BC4] text-white rotate-90 shadow-sm'
                          : 'bg-zinc-900 border border-zinc-700 text-zinc-400 group-hover:border-zinc-500 group-hover:text-white'
                      }`}
                    >
                      {isOpen ? (
                        <X size={14} strokeWidth={2.5} />
                      ) : (
                        <Plus size={14} strokeWidth={2.5} />
                      )}
                    </div>
                  </button>

                  {/* Accordion Answer Collapse Content */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-answer-${faq.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed pt-2.5 sm:pt-3 pl-5 sm:pl-6 pr-2 max-w-xl">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Right Column: Photo Card Matching Laundromat Machinery Scene (5 cols on large screens) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end sticky top-24">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-md lg:max-w-none aspect-[16/11] sm:aspect-[16/10] rounded-3xl overflow-hidden shadow-2xl border border-zinc-800 bg-zinc-900 relative group"
            >
              {/* Photo of Modern Industrial Laundromat Machines / Relaxed Customer */}
              <img
                src="https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=1000&q=80"
                alt="Modern row of gleaming laundromat washing machines"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              {/* Subtle gradient overlay for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />
              
              {/* Floating verified laundry support badge */}
              <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 z-10">
                <div className="flex items-center gap-2 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full bg-zinc-950/80 backdrop-blur-md border border-white/15 text-[11px] sm:text-xs font-semibold text-white shadow-lg">
                  <span className="w-2 h-2 rounded-full bg-[#094BC4] animate-pulse" />
                  <span>24/7 Customer Care Desk</span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </motion.section>
  );
};
