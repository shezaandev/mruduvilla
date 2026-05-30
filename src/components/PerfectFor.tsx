/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { useCasesData } from '../data';

export default function PerfectFor() {
  return (
    <section
      id="perfect-for"
      className="bg-ivory py-24 md:py-32 border-b border-forest/10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header Title */}
        <div className="max-w-3xl mb-16 md:mb-20 text-left">
          <span className="font-sans font-medium text-[11px] md:text-xs tracking-[0.2em] text-gold uppercase block mb-3">
            ✦ MADE FOR EVERY OCCASION
          </span>
          <h2 className="font-headings font-bold text-3xl sm:text-4xl md:text-[44px] leading-[1.15] text-forest tracking-tight">
            Whatever you're celebrating,<br />
            we have your space.
          </h2>
        </div>

        {/* Diagonal styling divider motif */}
        <div className="flex items-center gap-4 mb-16 opacity-30">
          <div className="h-[1px] w-12 bg-forest/30" />
          <span className="text-forest text-[10px]">✦</span>
        </div>

        {/* Cards Row: Horizontal scrollable track on mobile, 3x2 grid on desktop */}
        <div 
          className="flex lg:grid lg:grid-cols-3 gap-6 overflow-x-auto pb-6 -mx-6 px-6 lg:mx-0 lg:px-0 scrollbar-thin snap-x snap-mandatory"
          id="perfect-for-track bg-transparent"
        >
          {useCasesData.map((item, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              key={idx}
              className="min-w-[280px] sm:min-w-[320px] lg:min-w-0 snap-start bg-[#112b1e] rounded-2xl border border-white/10 hover:border-gold-light/40 p-9 hover:bg-[#153424] transition-all duration-300 shadow-[0_4px_32px_rgba(0,0,0,0.3)] hover:shadow-2xl flex flex-col items-center text-center group"
              id={`usecase-card-${idx}`}
            >
              {/* Massive Centered Emoji Indicator */}
              <div className="w-16 h-16 rounded-full bg-mist group-hover:bg-[#112b1e] flex items-center justify-center text-[36px] mb-6 shadow-sm border border-white/5 group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="font-headings font-bold text-xl text-forest mb-3">
                {item.title}
              </h3>

              {/* Support description */}
              <p className="font-sans text-stone text-sm leading-relaxed max-w-xs">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
