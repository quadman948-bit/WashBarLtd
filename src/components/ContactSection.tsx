import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, CheckCircle2, ArrowRight } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    service: 'Wash & Fold',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      service: 'Wash & Fold',
      message: '',
    });
    setIsSubmitted(false);
  };

  const contactCards = [
    {
      id: 'email-card',
      icon: Mail,
      title: 'Email',
      description: 'Have a question or need laundry assistance? Reach out to us directly.',
      value: 'contact@washbar.ng',
      href: 'mailto:contact@washbar.ng',
    },
    {
      id: 'phone-card',
      icon: Phone,
      title: 'Call & WhatsApp',
      description: 'Get instant help from our concierge team — no waiting, no hassle.',
      value: '09114441443',
      subValue: 'WhatsApp: 09079535884',
      href: 'tel:09114441443',
    },
    {
      id: 'location-card',
      icon: MapPin,
      title: 'Visit Us',
      description: "We'd love to welcome you — stop by our laundry headquarters.",
      value: '22 Ifiok Ojuolape Street',
      subValue: 'Osapa London, Lekki',
      href: '#contact',
    },
  ];

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full z-20 selection:bg-[#094BC4] selection:text-white"
    >
      {/* ─────────────────────────────────────────────────────────────
          TOP AREA: DARK FABRIC HERO BANNER & ARTISAN FORM CARD
      ───────────────────────────────────────────────────────────── */}
      <div className="relative w-full bg-zinc-950 text-white px-5 sm:px-8 lg:px-16 xl:px-24 pt-12 sm:pt-16 pb-20 lg:pb-24 overflow-hidden border-t border-zinc-900">
        
        {/* Background Basket / Fabric Texture with Vignette */}
        <div 
          className="absolute inset-0 opacity-15 pointer-events-none bg-cover bg-center mix-blend-screen"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=2000&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/85 via-zinc-950/95 to-zinc-950 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto">
          
          {/* Top Header Tag & Line Divider */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="w-full mb-6 sm:mb-8"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-[2px] bg-[#FF5722] inline-block flex-shrink-0" />
              <span className="text-xs sm:text-[13px] font-semibold tracking-tight text-white">
                Let's Connect
              </span>
            </div>

            <div className="relative w-full h-[1px] bg-zinc-800">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '8rem' }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="absolute left-0 top-0 h-[2px] bg-[#FF5722]"
              />
            </div>
          </motion.div>

          {/* Headline and Right-Aligned Copy */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-none"
            >
              Contact
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm text-zinc-400 max-w-sm lg:text-right leading-relaxed"
            >
              From daily wear to delicate fabrics, every piece is handled with expert care to ensure pristine results.
            </motion.p>
          </div>

          {/* Main White Contact Card with Artisan Photo & Underline Form */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white text-zinc-950 rounded-3xl sm:rounded-[32px] p-6 sm:p-8 lg:p-10 shadow-2xl border border-zinc-200/90"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Column: Laundry Specialist Portrait */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-sm aspect-[4/5] sm:aspect-[3/4] rounded-2xl overflow-hidden shadow-md bg-zinc-100 border border-zinc-200 group">
                  <img
                    src="https://media.istockphoto.com/id/2192660407/photo/professional-laundry-service-and-delivery.webp?a=1&b=1&s=612x612&w=0&k=20&c=QY67z_ujz3aHKZmhMlNioE5WidvW9bBUviT1TT-0DPM="
                    alt="WashBar garment specialist and craftsman in apron"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  {/* Subtle brand tint gradient on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none group-hover:from-[#094BC4]/20 transition-colors duration-500" />
                </div>
              </div>

              {/* Right Column: Clean Minimalist Line Form */}
              <div className="lg:col-span-7">
                <AnimatePresence mode="wait">
                  {isSubmitted ? (
                    <motion.div
                      key="success-state"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      className="py-10 text-center space-y-4"
                    >
                      <div className="w-14 h-14 rounded-full bg-[#094BC4]/10 text-[#094BC4] flex items-center justify-center mx-auto shadow-sm border border-[#094BC4]/20">
                        <CheckCircle2 size={30} />
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 tracking-tight">
                        Thank you, {formData.fullName || 'there'}!
                      </h3>
                      <p className="text-sm text-zinc-600 max-w-md mx-auto leading-relaxed">
                        Your inquiry for <strong className="text-[#094BC4] font-semibold">{formData.service}</strong> has been received. Our concierge team will reach out via <strong className="text-zinc-900">{formData.email}</strong> shortly.
                      </p>
                      <div className="pt-2">
                        <motion.button
                          onClick={handleReset}
                          whileHover={{ scale: 1.03, backgroundColor: '#073ca1' }}
                          whileTap={{ scale: 0.97 }}
                          className="px-6 py-2.5 rounded-full bg-[#094BC4] text-white font-bold text-xs sm:text-sm shadow-md shadow-[#094BC4]/25 hover:shadow-lg transition-all cursor-pointer border border-blue-400/20"
                        >
                          Send Another Message
                        </motion.button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="contact-form"
                      onSubmit={handleSubmit}
                      className="space-y-6"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      {/* Full Name */}
                      <div className="space-y-1">
                        <label htmlFor="contact-full-name" className="block text-xs sm:text-sm font-semibold text-zinc-800">
                          Full Name*
                        </label>
                        <input
                          id="contact-full-name"
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          placeholder="e.g. Alexander Vance"
                          className="w-full pb-2.5 pt-1 text-sm sm:text-base text-zinc-900 placeholder:text-zinc-400 bg-transparent border-b border-zinc-300 hover:border-zinc-400 focus:border-[#094BC4] focus:outline-none transition-colors"
                        />
                      </div>

                      {/* Email Address */}
                      <div className="space-y-1">
                        <label htmlFor="contact-email" className="block text-xs sm:text-sm font-semibold text-zinc-800">
                          Email Address*
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="e.g. alexander@example.com"
                          className="w-full pb-2.5 pt-1 text-sm sm:text-base text-zinc-900 placeholder:text-zinc-400 bg-transparent border-b border-zinc-300 hover:border-zinc-400 focus:border-[#094BC4] focus:outline-none transition-colors"
                        />
                      </div>

                      {/* Phone Number & Service Interested In */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-1">
                          <label htmlFor="contact-phone" className="block text-xs sm:text-sm font-semibold text-zinc-800">
                            Phone Number*
                          </label>
                          <input
                            id="contact-phone"
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="e.g. 09114441443"
                            className="w-full pb-2.5 pt-1 text-sm sm:text-base text-zinc-900 placeholder:text-zinc-400 bg-transparent border-b border-zinc-300 hover:border-zinc-400 focus:border-[#094BC4] focus:outline-none transition-colors"
                          />
                        </div>

                        <div className="space-y-1">
                          <label htmlFor="contact-service" className="block text-xs sm:text-sm font-semibold text-zinc-800">
                            Service Interested In
                          </label>
                          <select
                            id="contact-service"
                            value={formData.service}
                            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                            className="w-full pb-2.5 pt-1 text-sm sm:text-base text-zinc-900 bg-transparent border-b border-zinc-300 hover:border-zinc-400 focus:border-[#094BC4] focus:outline-none transition-colors cursor-pointer"
                          >
                            <option value="Wash & Fold">Wash & Fold</option>
                            <option value="Laundry & Dry-cleaning">Laundry & Dry-cleaning</option>
                            <option value="Ironing / Pressing">Ironing / Pressing</option>
                            <option value="Stain Removal">Stain Removal</option>
                            <option value="Shoes / Sneakers Cleaning">Shoes / Sneakers Cleaning</option>
                            <option value="Suits & Formal Wear Care">Suits & Formal Wear Care</option>
                            <option value="Duvets & Bedding Cleaning">Duvets & Bedding Cleaning</option>
                            <option value="Pickup & Doorstep Delivery">Pickup & Doorstep Delivery</option>
                          </select>
                        </div>
                      </div>

                      {/* Your Message */}
                      <div className="space-y-1">
                        <label htmlFor="contact-message" className="block text-xs sm:text-sm font-semibold text-zinc-800">
                          Your Message
                        </label>
                        <textarea
                          id="contact-message"
                          rows={3}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Tell us any special fabric instructions, preferences, or preferred pickup times..."
                          className="w-full pb-2.5 pt-1 text-sm sm:text-base text-zinc-900 placeholder:text-zinc-400 bg-transparent border-b border-zinc-300 hover:border-zinc-400 focus:border-[#094BC4] focus:outline-none transition-colors resize-none"
                        />
                      </div>

                      {/* Submit Action */}
                      <div className="pt-2 flex justify-start">
                        <motion.button
                          type="submit"
                          disabled={isSubmitting}
                          whileHover={{ scale: 1.03, backgroundColor: '#073ca1' }}
                          whileTap={{ scale: 0.97 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className="px-7 py-3 rounded-full bg-[#094BC4] text-white font-bold text-xs sm:text-sm tracking-tight shadow-md hover:shadow-xl hover:shadow-[#094BC4]/30 transition-all cursor-pointer inline-flex items-center gap-2 border border-blue-400/20"
                        >
                          {isSubmitting ? (
                            <span>Submitting...</span>
                          ) : (
                            <>
                              <span>Send Inquiry</span>
                              <ArrowRight size={15} />
                            </>
                          )}
                        </motion.button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </motion.div>

        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          BOTTOM AREA: WHAT MAKES OUR TEAM READY & 3 CONTACT CARDS
      ───────────────────────────────────────────────────────────── */}
      <div className="relative w-full bg-white text-zinc-950 px-5 sm:px-8 lg:px-16 xl:px-24 py-12 sm:py-16 lg:py-20 border-t border-zinc-100">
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
              <span className="w-2.5 h-2.5 rounded-[2px] bg-[#FF5722] inline-block flex-shrink-0" />
              <span className="text-xs sm:text-[13px] font-semibold tracking-tight text-zinc-900">
                Contact Info
              </span>
            </div>

            <div className="relative w-full h-[1px] bg-zinc-200">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '8rem' }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="absolute left-0 top-0 h-[2px] bg-[#FF5722]"
              />
            </div>
          </motion.div>

          {/* Heading Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-8 mb-10 sm:mb-14">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl"
            >
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-zinc-900 tracking-tight leading-[1.15]">
                What makes our —
                <br />
                our team is always ready.
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm text-zinc-600 max-w-sm lg:text-right leading-relaxed"
            >
              Trust us to handle the dirt, so you can focus on what matters most.
            </motion.p>
          </div>

          {/* 3 Contact Info Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {contactCards.map((card, index) => {
              const IconComp = card.icon;
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -4 }}
                  className="p-6 sm:p-8 rounded-3xl bg-[#F8FAFC] border border-zinc-200/80 hover:border-[#094BC4]/40 hover:shadow-xl hover:shadow-[#094BC4]/5 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    {/* Brand Royal Blue Circular Icon Container */}
                    <div className="w-12 h-12 rounded-full bg-[#094BC4]/10 text-[#094BC4] group-hover:bg-[#094BC4] group-hover:text-white flex items-center justify-center shadow-xs group-hover:scale-110 group-hover:shadow-md group-hover:shadow-[#094BC4]/20 transition-all duration-300">
                      <IconComp size={22} />
                    </div>

                    <div className="space-y-1.5 pt-1">
                      <h3 className="text-lg sm:text-xl font-bold text-zinc-900 tracking-tight group-hover:text-[#094BC4] transition-colors">
                        {card.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-6 mt-4 border-t border-zinc-200/60">
                    <a
                      href={card.href}
                      className="text-base sm:text-lg font-bold text-zinc-900 group-hover:text-[#094BC4] hover:underline transition-colors block tracking-tight"
                    >
                      {card.value}
                    </a>
                    {card.subValue && (
                      <p className="text-xs text-zinc-500 mt-1 font-medium">
                        {card.subValue}
                      </p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </motion.section>
  );
};
