/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';

interface HeroProps {
  onEnquireClick: () => void;
  onExploreClick: () => void;
}

export default function Hero({ onEnquireClick, onExploreClick }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex flex-col justify-center items-center overflow-hidden pt-24"
      style={{
        background: 'linear-gradient(160deg, #0d2218 0%, #1a3d28 25%, #2d5a3d 50%, #1e4530 75%, #0d2218 100%)'
      }}
    >
      {/* Subtle organic noise/texture overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />

      {/* Decorative premium faint gold blob in bottom-right quadrant */}
      <div 
        className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none opacity-40 bg-gold/15"
      />
      <div 
        className="absolute top-[10%] left-[-10%] w-[400px] h-[400px] rounded-full blur-[150px] pointer-events-none opacity-20 bg-forest/40"
      />

      {/* Hero content wrapper */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center flex flex-col items-center">
        {/* Top Tag Label -- Fades up 0.3s */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-6 flex items-center gap-1.5"
          id="hero-label-container"
        >
          <span className="text-gold-light text-xs md:text-sm">✦</span>
          <p className="font-sans font-medium text-[11px] md:text-xs tracking-[0.28em] text-gold-light uppercase text-center">
            PRIVATE VILLA RENTALS IN LONAVALA
          </p>
          <span className="text-gold-light text-xs md:text-sm">✦</span>
        </motion.div>

        {/* Main Display Title -- Fades up + translateY 0.6s */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-light text-white text-[45px] sm:text-6xl md:text-7xl lg:text-8xl leading-[1.05] tracking-tight text-center max-w-4xl"
          id="hero-title"
        >
          Your Private <span className="font-display italic text-gold-light">Sanctuary</span><br />
          in the Sahyadris
        </motion.h1>

        {/* Sub-headline -- Fades up 0.9s */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="font-sans font-light text-white/80 text-base md:text-lg lg:text-xl leading-relaxed text-center max-w-[620px] mt-8"
          id="hero-subtitle"
        >
          Exclusive 4BHK · 5BHK · 6BHK villas with private pool, caretaker & chef — just 2 hours from Mumbai & Pune.
        </motion.p>

        {/* Action Button Row -- Staggered 1.1s */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="flex flex-col sm:flex-row items-center gap-4 mt-10 md:mt-12"
          id="hero-cta-container"
        >
          <button
            onClick={onEnquireClick}
            className="w-full sm:w-auto bg-gold text-white font-sans font-semibold text-[15px] tracking-[0.08em] uppercase px-10 py-5 rounded-[4px] hover:bg-gold-light shadow-2xl hover:shadow-gold/20 transition-all duration-300 hover:scale-[1.03]"
            id="hero-cta-primary"
          >
            Enquire & Book Now
          </button>
          
          <button
            onClick={onExploreClick}
            className="w-full sm:w-auto border-1.5 border-white text-white font-sans font-medium text-[15px] tracking-[0.08em] uppercase px-8 py-[18px] rounded-[4px] hover:bg-white/10 transition-all duration-300 hover:scale-[1.03]"
            id="hero-cta-secondary"
          >
            View Villas ↓
          </button>
        </motion.div>

        {/* Trust Badges Stats Row -- Staggered 1.3s */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-6 md:gap-x-16 mt-16 md:mt-24 border-t border-white/10 pt-10 w-full max-w-3xl"
          id="hero-stats-grid"
        >
          {[
            { metric: "3", label: "Villa Sizes" },
            { metric: "20+", label: "Guests Capacity" },
            { metric: "4.2★", label: "Guest Rating" },
            { metric: "24/7", label: "Caretaker" }
          ].map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <span className="font-display font-light text-gold-light text-4xl sm:text-5xl leading-none">
                {stat.metric}
              </span>
              <span className="font-sans text-[11px] md:text-xs text-white/50 uppercase tracking-widest mt-2 font-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Downward Pulse Scroll Indicator */}
      <div 
        onClick={onExploreClick}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer group z-10"
        id="hero-scroll-indicator"
      >
        <span className="font-sans text-[10px] uppercase font-light text-white/40 tracking-[0.2em] group-hover:text-gold-light transition-colors">
          scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="text-white/40 group-hover:text-gold-light transition-colors"
        >
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </div>
    </section>
  );
}
