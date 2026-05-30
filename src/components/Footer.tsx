/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Instagram, Facebook, Youtube, MessageSquare, Phone, MapPin, Clock } from 'lucide-react';

interface FooterProps {
  onNavClick: (href: string) => void;
}

export default function Footer({ onNavClick }: FooterProps) {
  const handleLinkGroupClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    onNavClick(href);
  };

  return (
    <footer
      id="footer"
      className="bg-[#0F2218] text-white pt-20 pb-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Column 1 - Brand Column */}
          <div className="lg:col-span-4 flex flex-col items-start text-left">
            <a href="#home" onClick={(e) => handleLinkGroupClick(e, '#home')} className="flex flex-col mb-4">
              <span className="font-display font-semibold text-3xl text-white tracking-normal">
                Mrudu Villa
              </span>
              <span className="font-sans font-medium text-[10px] tracking-[0.25em] text-gold-light mt-0.5">
                LONAVALA
              </span>
            </a>
            
            <p className="font-sans font-light text-white/50 text-[14px] leading-relaxed max-w-[270px] mb-8">
              Your private sanctuary in the heart of the Western Ghats. Fully-staffed luxury villas built for unhurried comfort.
            </p>

            {/* Social Icons row */}
            <div className="flex items-center gap-4" id="footer-social-icons">
              {[
                { icon: <Instagram className="w-5 h-5" />, href: "https://instagram.com" },
                { icon: <Facebook className="w-5 h-5" />, href: "https://facebook.com" },
                { icon: <Youtube className="w-5 h-5" />, href: "https://youtube.com" },
                { icon: <MessageSquare className="w-5 h-5" />, href: "https://wa.me/918698342868" }
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full border border-white/10 hover:border-gold hover:bg-white/5 hover:text-gold-light text-white/60 flex items-center justify-center transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div className="lg:col-span-2 flex flex-col items-start text-left">
            <span className="font-sans font-semibold text-[11px] tracking-[0.2em] text-gold uppercase mb-6 block">
              EXPLORE
            </span>
            <ul className="space-y-3.5">
              {[
                { label: "Home", href: "#home" },
                { label: "Our Villas", href: "#villas" },
                { label: "Amenities", href: "#amenities" },
                { label: "Gallery", href: "#gallery" },
                { label: "Reviews", href: "#reviews" },
                { label: "Contact Us", href: "#contact" }
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkGroupClick(e, link.href)}
                    className="font-sans text-[14px] text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Our Villas */}
          <div className="lg:col-span-3 flex flex-col items-start text-left">
            <span className="font-sans font-semibold text-[11px] tracking-[0.2em] text-gold uppercase mb-6 select-none block">
              PROPERTIES
            </span>
            <ul className="space-y-3.5">
              {[
                { label: "4 BHK Villa (The Meadow)", href: "#villas" },
                { label: "5 BHK Villa (The Garden)", href: "#villas" },
                { label: "6 BHK Villa (The Estate)", href: "#villas" },
                { label: "Group Bookings", href: "#contact" },
                { label: "Corporate Offsites", href: "#contact" }
              ].map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkGroupClick(e, link.href)}
                    className="font-sans text-[14px] text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Contact Info */}
          <div className="lg:col-span-3 flex flex-col items-start text-left">
            <span className="font-sans font-semibold text-[11px] tracking-[0.2em] text-gold uppercase mb-6 block">
              GET IN TOUCH
            </span>
            <div className="space-y-4 mb-6">
              <a
                href="tel:+918698342868"
                className="flex items-center gap-3 font-sans text-[14px] text-white/70 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-gold-light flex-shrink-0" />
                <span>+91 86983 42868</span>
              </a>

              <div className="flex items-start gap-3 font-sans text-[14px] text-white/70">
                <MapPin className="w-4 h-4 text-gold-light mt-0.5 flex-shrink-0" />
                <span>Malavali, Lonavala, MH 410405</span>
              </div>

              <div className="flex items-center gap-3 font-sans text-[14px] text-white/70">
                <Clock className="w-4 h-4 text-gold-light flex-shrink-0" />
                <span>8 AM – 10 PM, Daily</span>
              </div>
            </div>

            {/* Small WhatsApp pill */}
            <a
              href="https://wa.me/918698342868"
              target="_blank"
              rel="noreferrer"
              referrerPolicy="no-referrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-emerald-600 text-white font-sans font-semibold text-xs py-3 px-5 rounded-[4px] shadow transition-colors"
              id="footer-wa-btn"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

        </div>

        {/* Separator rule */}
        <div className="border-t border-white/[0.08] mt-16 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-sans text-xs text-white/35">
            &copy; 2026 Mrudu Villa Lonavala. All rights reserved. Registered Lodging Business.
          </p>
          <div className="flex gap-6 font-sans text-xs text-white/35">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span>·</span>
            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
