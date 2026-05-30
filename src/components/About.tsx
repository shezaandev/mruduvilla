/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

interface AboutProps {
  onExploreVillasClick: () => void;
}

export default function About({ onExploreVillasClick }: AboutProps) {
  const pills = [
    { label: "🌿 Private Bungalows" },
    { label: "🏊 Exclusive Pool" },
    { label: "👨‍🍳 Cook on Request" },
    { label: "🚗 Free Parking" },
    { label: "📶 High-Speed WiFi" },
    { label: "🔒 Fully Private" }
  ];

  return (
    <section
      id="about"
      className="bg-ivory py-24 md:py-32 overflow-hidden border-b border-forest/10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-center">
          
          {/* Left Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col items-start text-left"
            id="about-text-column"
          >
            <span className="font-sans font-medium text-[11px] md:text-xs tracking-[0.2em] text-gold uppercase mb-4 flex items-center gap-2">
              <span>✦</span> WELCOME TO MRUDU VILLA
            </span>
            
            <h2 className="font-headings font-bold text-3xl sm:text-4xl md:text-5xl lg:text-[46px] leading-[1.2] text-forest mb-8 tracking-tight">
              A home in the hills,<br />
              crafted for moments<br />
              <span className="font-display italic font-light text-gold">that last forever.</span>
            </h2>

            <div className="space-y-6 font-sans text-base md:text-[17px] text-stone leading-[1.8] max-w-xl">
              <p>
                Nestled in the quiet foothills of Malavali, just minutes from Lonavala's misty valleys, Mrudu Villa is a collection of fully private bungalows designed for those who believe the best moments happen away from crowds.
              </p>
              <p>
                Whether you're gathering three generations of family, celebrating a milestone birthday, or simply escaping the city's noise — our villas offer the rare luxury of complete privacy, attentive caretaker service, and the unhurried rhythm of the Western Ghats.
              </p>
            </div>

            {/* Feature pills row */}
            <div className="flex flex-wrap gap-3 mt-10" id="about-feature-pills">
              {pills.map((pill, idx) => (
                <div
                  key={idx}
                  className="bg-mist px-5 py-2.5 rounded-full font-sans font-medium text-[13px] md:text-sm text-forest border border-forest/5 hover:bg-forest/5 hover:scale-[1.02] transition-all"
                >
                  {pill.label}
                </div>
              ))}
            </div>

            {/* Explore our properties text link with animated underline */}
            <div className="mt-10" id="about-cta-link">
              <button
                onClick={onExploreVillasClick}
                className="font-sans font-semibold text-gold hover:text-gold-light text-base tracking-wide inline-flex items-center gap-1.5 nav-link-underline cursor-pointer py-1"
              >
                Explore Our Villas &rarr;
              </button>
            </div>
          </motion.div>

          {/* Right Stacked Image Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-5 relative flex justify-center items-center"
            id="about-visual-column"
          >
            {/* Visual composition with subtle rotation & premium gold border offsets */}
            <div className="relative w-full max-w-[400px] aspect-[4/5] sm:aspect-[3/4] rounded-2xl overflow-visible">
              
              {/* Outer gold frame offset representing the luxury brand aesthetics */}
              <div className="absolute inset-0 border-4 border-gold-light rounded-xl transform translate-x-3 translate-y-3 pointer-events-none" />
              
              {/* Main scenic villa mockup illustration/gradient */}
              <div
                className="absolute inset-0 rounded-xl overflow-hidden shadow-2xl transform -rotate-1 hover:rotate-0 transition-transform duration-500"
                style={{
                  background: 'linear-gradient(135deg, #1B3A2D 0%, #4A7C59 60%, #B8882A 100%)',
                }}
              >
                {/* Visual content layering of a premium forest resort */}
                <div className="absolute inset-0 opacity-40 mix-blend-overlay bg-black" />
                
                {/* Simulated pool view graphic using luxury styling */}
                <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-black/80 via-forest/40 to-transparent flex flex-col justify-end p-6">
                  <span className="font-sans text-[11px] uppercase tracking-[0.25em] text-gold-light font-medium mb-1">
                    ESTATE EXTERIOR
                  </span>
                  <h3 className="font-display font-light text-xl text-white">
                    Private Sanctuaries at Malavali
                  </h3>
                </div>

                {/* Simulated clouds / mountain mist vector graphic */}
                <div className="absolute top-[20%] left-0 right-0 h-16 bg-white/10 blur-xl rounded-full transform -skew-y-12" />
                <div className="absolute top-[35%] left-[-20%] w-[120%] h-12 bg-white/5 blur-lg rounded-full transform rotate-6" />
              </div>

              {/* Overlapping Guest testimonial white card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="absolute bottom-[-30px] left-[-20px] md:left-[-40px] bg-[#0c1e15] rounded-xl shadow-[0_12px_40px_rgba(0,0,0,0.5)] p-6 max-w-[280px] border border-gold-light/20"
                id="about-floating-testimonial"
              >
                <div className="flex text-gold gap-1 text-sm mb-2.5">
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span className="text-gold-light font-sans text-xs ml-1 bg-mist px-1.5 py-0.5 rounded font-medium">4.2 / 5</span>
                </div>
                <p className="font-display italic text-white text-[15px] leading-relaxed mb-3">
                  "Absolutely stunning stay. The pool and caretaker service were exceptional."
                </p>
                <p className="font-sans text-xs font-semibold text-gold-light uppercase tracking-wider">
                  — Priya M., Mumbai
                </p>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
