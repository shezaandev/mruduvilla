/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { attractionsData } from '../data';
import { Attraction } from '../types';

export default function NearbyAttractions() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 10 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" }
    }
  };

  return (
    <section
      id="activities"
      className="bg-forest py-24 md:py-32 text-ivory overflow-hidden relative border-b border-ivory/10"
    >
      {/* Background radial highlight */}
      <div className="absolute top-[30%] left-[5%] w-[400px] h-[400px] rounded-full blur-[130px] bg-sage/20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <span className="font-sans font-medium text-[11px] md:text-xs tracking-[0.2em] text-gold uppercase block mb-3">
            ✦ EXPLORE AROUND YOU
          </span>
          <h2 className="font-display font-light italic text-4xl sm:text-5xl md:text-[48px] text-ivory">
            Adventure is just minutes away.
          </h2>
          <div className="h-[1px] w-12 bg-gold/30 mx-auto mt-4" />
        </div>

        {/* 8-card grid: 4 columns on desktop, 2 columns on mobile */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 text-left mb-16 md:mb-20"
          id="attractions-grid"
        >
          {attractionsData.map((place: Attraction, idx: number) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="bg-[#122c1f]/[0.04] border border-[#0d2218]/10 hover:border-gold/40 hover:bg-[#122c1f]/[0.07] rounded-xl p-6 flex flex-col items-start gap-4 transition-all duration-300 hover:scale-[1.02] shadow-[0_4px_24px_rgba(13,34,24,0.04)] group"
              id={`attraction-card-${idx}`}
            >
              {/* Icon Row */}
              <div className="text-3xl select-none group-hover:scale-115 transition-transform duration-300">
                {place.icon}
              </div>

              {/* Text content details */}
              <div>
                <h3 className="font-sans font-medium text-[15px] text-ivory tracking-wide group-hover:text-gold transition-colors">
                  {place.name}
                </h3>
                <p className="font-sans text-[13px] text-gold mt-1 font-semibold">
                  {place.distance}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Coordinated Google Map Embed Iframe */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="w-full h-[400px] rounded-2xl overflow-hidden shadow-2xl border border-ivory/10"
          id="map-embed-wrapper"
        >
          <iframe
            src="https://maps.google.com/maps?q=18.7669,73.4085&z=14&t=&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Mrudu Villa Lonavala Location Map"
            className="w-full h-full transition-all duration-500"
          />
        </motion.div>

      </div>
    </section>
  );
}
