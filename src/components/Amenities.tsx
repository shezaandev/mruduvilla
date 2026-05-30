/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { amenitiesData } from '../data';
import { AmenityItem } from '../types';

export default function Amenities() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" }
    }
  };

  return (
    <section
      id="amenities"
      className="bg-ivory py-24 md:py-32 relative text-white overflow-hidden border-b border-white/5"
    >
      {/* Decorative ambient background glows */}
      <div className="absolute top-[20%] right-[-10%] w-[350px] h-[350px] rounded-full blur-[100px] bg-sage/25 pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[450px] h-[450px] rounded-full blur-[120px] bg-gold/10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header content */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <span className="font-sans font-medium text-[11px] md:text-xs tracking-[0.2em] text-gold-light uppercase block mb-4">
            ✦ WHAT'S INCLUDED
          </span>
          <h2 className="font-display font-light italic text-4xl sm:text-5xl md:text-[52px] leading-tight text-white mb-4">
            Every luxury, thoughtfully arranged.
          </h2>
          <div className="h-[1px] w-16 bg-gold/30 mx-auto mt-6" />
        </div>

        {/* Amenity Grid with scrolling viewport entrance */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-12 text-left"
          id="amenities-grid-container"
        >
          {amenitiesData.map((amenity: AmenityItem, idx: number) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="flex flex-col items-start group"
              id={`amenity-item-${idx}`}
            >
              {/* Icon Container */}
              <div className="w-12 h-12 rounded-full bg-white/[0.08] hover:bg-gold/10 border border-white/[0.15] hover:border-gold-light/35 flex items-center justify-center text-2xl transition-all duration-300 group-hover:scale-110 shadow-lg">
                {amenity.icon}
              </div>

              {/* Headline */}
              <h3 className="font-sans font-medium text-15px text-white mt-4.5 mb-1 tracking-wide group-hover:text-gold-light transition-colors duration-300">
                {amenity.title}
              </h3>

              {/* Support Copy */}
              <p className="font-sans text-[13px] text-white/55 leading-relaxed">
                {amenity.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Centered luxury branding note */}
        <div className="text-center mt-16 md:mt-24 border-t border-white/[0.08] pt-12">
          <motion.p
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display font-light italic text-xl md:text-22px text-white/60 tracking-wider"
          >
            "All amenities are included in your booking. No hidden charges."
          </motion.p>
        </div>

      </div>
    </section>
  );
}
