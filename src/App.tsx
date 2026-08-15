import React, { useState } from 'react';
import { Header } from './components/Header';
import { BackgroundLayer } from './components/BackgroundLayer';
import { HeroOfferCTA } from './components/HeroOfferCTA';
import { ServiceVideoCard } from './components/ServiceVideoCard';
import { AboutSection } from './components/AboutSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { SectionDivider } from './components/SectionDivider';
import { Footer } from './components/Footer';
import { MenuOverlay } from './components/MenuOverlay';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const elem = document.getElementById(sectionId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-zinc-950 text-white overflow-x-hidden selection:bg-[#094BC4] selection:text-white">
      {/* Hero Section Container */}
      <section 
        id="hero" 
        className="relative w-full min-h-screen min-h-[640px] max-h-[1400px] flex flex-col justify-between overflow-hidden bg-zinc-950 text-white select-none"
      >
        {/* Background with cinematic lighting & laundry specialist portrait */}
        <BackgroundLayer />

        {/* Top Header Navigation */}
        <Header
          onOpenMenu={() => setIsMenuOpen(true)}
          onOpenServices={() => scrollToSection('services')}
          onOpenAbout={() => scrollToSection('about')}
          onOpenContact={() => scrollToSection('contact')}
        />

        {/* Middle Interactive Hero Content */}
        <div className="relative z-20 w-full px-5 sm:px-8 lg:px-12 my-auto pointer-events-auto">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-8 pt-4 pb-2">
            
            {/* Left: Clear "Enjoy 50% Launch Offer" Call-To-Action under Hero Title */}
            <div className="w-full md:w-auto flex justify-start">
              <HeroOfferCTA
                onClaimOffer={() => scrollToSection('contact')}
              />
            </div>

            {/* Right: Service Video Card with Inline Silent Washing Machine Player */}
            <div className="w-full md:w-auto flex justify-end">
              <ServiceVideoCard
                onOpenServices={() => scrollToSection('services')}
              />
            </div>

          </div>
        </div>

        {/* Bottom Spacer for balanced layout */}
        <div className="h-6 sm:h-10 pointer-events-none" />
      </section>

      {/* About Us Section */}
      <AboutSection 
        onContact={() => scrollToSection('contact')}
      />

      {/* How It Works Section */}
      <HowItWorksSection 
        onBookPickup={() => scrollToSection('contact')}
      />

      {/* Our Services Section */}
      <ServicesSection
        onContact={() => scrollToSection('contact')}
      />

      {/* Why Choose Us Section */}
      <WhyChooseUsSection
        onGetStarted={() => scrollToSection('contact')}
      />

      {/* Testimonials / Feedback Section */}
      <TestimonialsSection />

      {/* FAQ Section */}
      <FAQSection />

      {/* Contact Us Section */}
      <ContactSection />

      {/* Visual Transition Divider */}
      <SectionDivider />

      {/* Footer Section */}
      <Footer
        onScrollToContact={() => scrollToSection('contact')}
        onScrollToSection={scrollToSection}
      />

      {/* Fullscreen Menu Overlay */}
      <MenuOverlay
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onSelectAbout={() => {
          setIsMenuOpen(false);
          scrollToSection('about');
        }}
        onSelectHowItWorks={() => {
          setIsMenuOpen(false);
          scrollToSection('how-it-works');
        }}
        onSelectServices={() => {
          setIsMenuOpen(false);
          scrollToSection('services');
        }}
        onSelectWhyChooseUs={() => {
          setIsMenuOpen(false);
          scrollToSection('why-choose-us');
        }}
        onSelectTestimonials={() => {
          setIsMenuOpen(false);
          scrollToSection('testimonials');
        }}
        onSelectFAQ={() => {
          setIsMenuOpen(false);
          scrollToSection('faq');
        }}
        onSelectContact={() => {
          setIsMenuOpen(false);
          scrollToSection('contact');
        }}
      />
    </div>
  );
}
