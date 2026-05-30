/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone } from 'lucide-react';

interface NavbarProps {
  onBookNowClick: () => void;
}

export default function Navbar({ onBookNowClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Villas", href: "#villas" },
    { label: "Amenities", href: "#amenities" },
    { label: "Gallery", href: "#gallery" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact", href: "#contact" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const topOffset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - topOffset,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0d2218]/90 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.3)] border-b border-gold-light/15 py-3'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo Brand */}
          <a href="#home" onClick={(e) => handleLinkClick(e, '#home')} className="flex flex-col group" id="nav-brand">
            <span className="font-display font-semibold text-2xl tracking-normal transition-colors duration-300 text-white">
              Mrudu Villa
            </span>
            <span className="font-sans font-medium text-[9px] tracking-[0.25em] transition-colors duration-300 text-gold-light">
              LONAVALA
            </span>
          </a>
 
          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8" id="nav-desktop-links">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="font-sans text-[14px] font-medium tracking-[0.06em] nav-link-underline transition-colors duration-300 text-white/90 hover:text-gold-light"
              >
                {link.label}
              </a>
            ))}
          </div>
 
          {/* Right Controls */}
          <div className="hidden lg:flex items-center gap-6" id="nav-desktop-actions">
            <a
              href="tel:+918698342868"
              className="font-sans font-medium text-[13px] tracking-wide flex items-center gap-2 transition-colors duration-300 text-white hover:text-gold-light"
            >
              <Phone className="w-4 h-4 text-gold-light" />
              <span>+91 86983 42868</span>
            </a>
            <button
              onClick={onBookNowClick}
              className="bg-gold text-white font-sans font-medium text-[13px] tracking-[0.08em] uppercase px-6 py-2.5 rounded-[4px] hover:bg-gold-light shadow-md transition-all duration-300 hover:scale-[1.02]"
              id="btn-nav-book"
            >
              Book Now
            </button>
          </div>
 
          {/* Mobile Operations */}
          <div className="flex lg:hidden items-center gap-4" id="nav-mobile-container">
            <a
              href="tel:+918698342868"
              className="p-2 rounded-full transition-colors text-white bg-white/10 hover:bg-white/15"
            >
              <Phone className="w-5 h-5" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 transition-colors text-white"
              aria-label="Open navigation menu"
              id="btn-mobile-menu-open"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* Full screen mobile overlay menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 bg-ivory z-[9999] flex flex-col justify-between p-8"
            id="mobile-nav-overlay"
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="font-display font-semibold text-2xl text-white">Mrudu Villa</span>
                <span className="font-sans font-medium text-[9px] tracking-[0.25em] text-gold-light">LONAVALA</span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="text-white p-2 rounded-full border border-white/10 hover:bg-white/5 transition-colors"
                aria-label="Close navigation menu"
                id="btn-mobile-menu-close"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Links Content */}
            <div className="flex flex-col items-center justify-center gap-6 my-auto" id="mobile-overlay-links">
              {navLinks.map((link, index) => (
                <motion.a
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * index, duration: 0.3 }}
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="font-display font-light text-3xl tracking-wide text-white hover:text-gold-light transition-colors py-2"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>

            {/* Footer details inside Drawer */}
            <div className="flex flex-col items-center gap-4 border-t border-white/10 pt-6 text-center" id="mobile-overlay-footer">
              <p className="font-sans text-xs tracking-widest text-white/50 uppercase">Instant Reservation</p>
              <a href="tel:+918698342868" className="font-sans text-xl font-medium text-gold-light hover:text-white transition-colors">
                +91 86983 42868
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onBookNowClick();
                }}
                className="w-full max-w-xs bg-gold hover:bg-gold-light text-white font-sans font-medium py-3 px-6 rounded-[4px] uppercase tracking-[0.1em] text-sm shadow-lg transition-transform active:scale-95"
              >
                Book Your Villa
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
