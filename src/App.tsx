/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp, MessageCircle } from 'lucide-react';

// Import subcomponents
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import VillaTypes from './components/VillaTypes';
import Amenities from './components/Amenities';
import PerfectFor from './components/PerfectFor';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import NearbyAttractions from './components/NearbyAttractions';
import BookingForm from './components/BookingForm';
import FaqAccordion from './components/FaqAccordion';
import Footer from './components/Footer';

export default function App() {
  const [preselectedBhk, setPreselectedBhk] = useState<string>("Not Sure");
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [whatsappTooltipVisible, setWhatsappTooltipVisible] = useState(false);

  // Monitor scroll height to show Back-to-Top trigger
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll handler with scroll offsets
  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      const topOffset = 80; // Navbar height offset
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - topOffset,
        behavior: 'smooth',
      });
    }
  };

  // When card "Enquire About This Villa" button is pressed
  const handleEnquireVilla = (bhkType: string) => {
    setPreselectedBhk(bhkType);
    scrollToSection('#contact');
  };

  const handleBookNow = () => {
    setPreselectedBhk("Not Sure");
    scrollToSection('#contact');
  };

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="relative min-h-screen font-sans bg-ivory scroll-smooth" id="app-root-container">
      
      {/* 1. Header Navigation Glassmorphism Node */}
      <Navbar onBookNowClick={handleBookNow} />

      {/* 2. Hero viewport */}
      <Hero 
        onEnquireClick={handleBookNow} 
        onExploreClick={() => scrollToSection('#about')} 
      />

      {/* Decorative center diamond divider */}
      <div className="flex items-center justify-center gap-4 py-1.5 opacity-30 bg-ivory">
        <div className="h-[1px] w-16 bg-forest/30" />
        <span className="text-forest text-[11px]">◆</span>
        <div className="h-[1px] w-16 bg-forest/30" />
      </div>

      {/* 3. About intro column */}
      <About onExploreVillasClick={() => scrollToSection('#villas')} />

      {/* 4. Villa Properties Catalog list */}
      <VillaTypes onEnquireVilla={handleEnquireVilla} />

      {/* 5. Dark theme Premium Amenities list */}
      <Amenities />

      {/* 6. Made for occasions grid layout */}
      <PerfectFor />

      {/* 7. Image masonry column gallery with lightbox */}
      <Gallery />

      {/* 8. Verified slide testimonies carousel */}
      <Reviews />

      {/* 9. Second dark theme nearby activity node & Map */}
      <NearbyAttractions />

      {/* 10. Direct Booking/Enquiry split card & Details */}
      <BookingForm preselectedBhk={preselectedBhk} />

      {/* 11. FAQ accordion columns */}
      <FaqAccordion />

      {/* 12. Deepest forest footer directory */}
      <Footer onNavClick={scrollToSection} />

      {/* --- FLOATING CONSTANT COMPONENT WIDGETS --- */}

      {/* WhatsApp Floating Pulsing Bubble with Custom Left tooltip on Hover */}
      <div 
        className="fixed bottom-6 right-6 z-[9990] flex items-center gap-3.5"
        id="floating-whatsapp-widget"
      >
        <AnimatePresence>
          {whatsappTooltipVisible && (
            <motion.div
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 15 }}
              className="bg-[#1E1E1E] text-white font-sans font-medium text-xs tracking-wider px-4 py-2.5 rounded shadow-xl border border-white/5 whitespace-nowrap select-none"
              id="whatsapp-floater-tooltip"
            >
              Chat with us! 🌿
            </motion.div>
          )}
        </AnimatePresence>

        <a
          href="https://wa.me/918698342868?text=Hi%2C%20I'm%20interested%20in%20booking%20Mrudu%20Villa%20Lonavala"
          target="_blank"
          rel="noreferrer"
          referrerPolicy="no-referrer"
          onMouseEnter={() => setWhatsappTooltipVisible(true)}
          onMouseLeave={() => setWhatsappTooltipVisible(false)}
          className="whatsapp-pulse-btn w-[60px] h-[60px] bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-2xl hover:bg-emerald-600 transition-all duration-300 hover:scale-[1.08] active:scale-95"
          aria-label="Direct Chat on WhatsApp"
        >
          <MessageCircle className="w-7 h-7 stroke-[2.2px] fill-current" />
        </a>
      </div>

      {/* Scroll to Top Trigger - appears after Hero threshold has been passed */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 10 }}
            onClick={handleScrollToTop}
            className="fixed bottom-[96px] right-8 z-[9985] w-11 h-11 bg-gold text-white border border-white/10 rounded-full flex items-center justify-center shadow-2xl hover:bg-gold-light transition-all duration-300 hover:scale-105"
            aria-label="Scroll to top of page"
            id="floating-scroll-top-btn"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
