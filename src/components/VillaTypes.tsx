/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { BedDouble, Bath, Users, Maximize, ArrowRight } from 'lucide-react';
import { VillaProperty } from '../types';
import { villasData } from '../data';

interface VillaTypesProps {
  onEnquireVilla: (vhkType: string) => void;
}

export default function VillaTypes({ onEnquireVilla }: VillaTypesProps) {
  return (
    <section
      id="villas"
      className="bg-mist py-24 md:py-32 border-b border-forest/10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header content */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <span className="font-sans font-medium text-[11px] md:text-xs tracking-[0.2em] text-sage uppercase block mb-3">
            ✦ OUR PROPERTIES
          </span>
          <h2 className="font-headings font-bold text-3xl sm:text-4xl md:text-5xl text-forest mb-4 leading-tight tracking-tight">
            Choose Your Perfect Villa
          </h2>
          <p className="font-sans text-stone text-base md:text-[17px] leading-relaxed">
            All villas come with private pool, dedicated caretaker, and complete exclusivity. Just pack your bags and check into paradise.
          </p>
        </div>

        {/* Decorative Diamond Leaf divider */}
        <div className="flex items-center justify-center gap-4 mb-16 opacity-35">
          <div className="h-[1px] w-12 bg-forest/30" />
          <span className="text-forest text-[10px]">◆</span>
          <div className="h-[1px] w-12 bg-forest/30" />
        </div>

        {/* Villa Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="villas-cards-grid">
          {villasData.map((villa: VillaProperty, idx: number) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              key={villa.id}
              className="bg-ivory rounded-2xl overflow-hidden shadow-[0_8px_48px_rgba(27,58,45,0.08)] border border-forest/5 flex flex-col group hover:-translate-y-2 hover:shadow-[0_20px_64px_rgba(27,58,45,0.14)] transition-all duration-400"
              id={`villa-card-${villa.id}`}
            >
              {/* Image Area placeholder utilizing rich high-luxury brand gradients */}
              <div
                className="relative w-full aspect-[4/3] overflow-hidden"
                style={{ background: villa.gradient }}
              >
                {/* Visual accents for depth */}
                <div className="absolute inset-0 bg-black/10 mix-blend-multiply" />
                <div className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-black/20 to-transparent" />
                
                {/* Soft pool ripples simulation overlay */}
                <div className="absolute inset-0 opacity-[0.08] pointer-events-none"
                  style={{
                    backgroundImage: `radial-gradient(ellipse at 50% 50%, #ffffff 0%, transparent 80%)`,
                  }}
                />

                {/* Left Badge: BHK */}
                <div className="absolute top-4 left-4 bg-gold text-white font-sans text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-[4px] shadow-md">
                  {villa.bhk}
                </div>

                {/* Right Badge: Most Popular for 5BHK only */}
                {villa.isPopular && (
                  <div className="absolute top-4 right-4 bg-[#0d2218] text-gold-light font-sans text-[10px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-md border border-gold-light/20">
                    Most Popular
                  </div>
                )}

                {/* Visual Gradient Label inside cover */}
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end bg-gradient-to-t from-black/50 to-transparent p-2 rounded">
                  <span className="text-[10px] uppercase font-sans text-white/90 tracking-[0.2em]">
                    PRIVATE OASIS
                  </span>
                </div>
              </div>

              {/* Card Body content */}
              <div className="p-7 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-headings font-bold text-2xl text-forest mb-2 group-hover:text-gold transition-colors duration-300">
                    {villa.name}
                  </h3>
                  
                  <p className="font-display italic text-sm text-gold mb-3">
                    {villa.tagline}
                  </p>

                  <p className="font-sans text-stone text-sm leading-relaxed mb-6 line-clamp-2">
                    {villa.description}
                  </p>

                  {/* Horizontal dividing border */}
                  <div className="border-t border-forest/10 my-4" />

                  {/* Specs Columns */}
                  <div className="grid grid-cols-2 gap-y-4 gap-x-2 my-5 text-left">
                    <div className="flex items-center gap-2.5 font-sans text-[13px] text-charcoal/80">
                      <BedDouble className="w-4 h-4 text-sage flex-shrink-0" />
                      <span>{villa.bedrooms} Bedrooms</span>
                    </div>

                    <div className="flex items-center gap-2.5 font-sans text-[13px] text-charcoal/80">
                      <Bath className="w-4 h-4 text-sage flex-shrink-0" />
                      <span>{villa.bathrooms} Bathrooms</span>
                    </div>

                    <div className="flex items-center gap-2.5 font-sans text-[13px] text-charcoal/80">
                      <Users className="w-4 h-4 text-sage flex-shrink-0" />
                      <span>{villa.guests}</span>
                    </div>

                    <div className="flex items-center gap-2.5 font-sans text-[13px] text-charcoal/80">
                      <Maximize className="w-4 h-4 text-sage flex-shrink-0" />
                      <span>{villa.sqft}</span>
                    </div>
                  </div>

                  {/* Amenity Pills row */}
                  <div className="flex flex-wrap gap-1.5 mt-5 mb-8" id={`villa-amenity-pills-${villa.id}`}>
                    {villa.amenities.map((amenity, idx) => (
                      <span
                        key={idx}
                        className="bg-mist px-2.5 py-1 rounded font-sans font-medium text-[11px] text-forest/90 uppercase tracking-widest border border-forest/5"
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Full-width Enquire Gold Fill Button */}
                <button
                  onClick={() => onEnquireVilla(villa.bhk)}
                  className="w-full bg-gold hover:bg-gold-light text-white font-sans font-semibold text-xs tracking-[0.1em] uppercase py-4 rounded-[4px] shadow-sm hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group/btn"
                  id={`btn-enquire-${villa.id}`}
                >
                  <span>Enquire About This Villa</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1.5 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
