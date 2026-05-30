/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { faqsData } from '../data';
import { FaqItem } from '../types';

export default function FaqAccordion() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggleFaq = (id: string) => {
    setOpenIds(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Splitting faqs into 2 columns for beautiful desktop balance
  const firstHalf = faqsData.slice(0, 5);
  const secondHalf = faqsData.slice(5);

  return (
    <section
      id="faq"
      className="bg-mist py-24 md:py-32 border-b border-forest/10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header content */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <span className="font-sans font-medium text-[11px] md:text-xs tracking-[0.2em] text-sage uppercase block mb-3">
            ✦ FREQUENTLY ASKED
          </span>
          <h2 className="font-headings font-bold text-3xl sm:text-4xl md:text-[44px] text-forest mb-4 tracking-tight leading-tight">
            Everything you need to know.
          </h2>
          <div className="h-[1px] w-12 bg-forest/20 mx-auto mt-4" />
        </div>

        {/* Two column accordion cards responsive container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 items-start" id="faqs-grid-wrapper">
          
          {/* Column 1 Faqs */}
          <div className="space-y-2">
            {firstHalf.map((item) => {
              const isOpen = !!openIds[item.id];
              return (
                <div key={item.id} className="border-b border-forest/15 py-5 text-left flex flex-col">
                  <button
                    onClick={() => toggleFaq(item.id)}
                    className="w-full flex items-center justify-between gap-4 font-sans font-medium text-[16px] text-forest hover:text-gold transition-colors focus:outline-none py-1 text-left"
                    aria-expanded={isOpen}
                    id={`faq-btn-${item.id}`}
                  >
                    <span>{item.question}</span>
                    <span className="font-display font-light text-2xl select-none flex-shrink-0 text-gold ml-2 leading-none">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                        id={`faq-answer-${item.id}`}
                      >
                        <div className="font-sans text-[14px] text-stone leading-relaxed pb-4 pt-2">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Column 2 Faqs */}
          <div className="space-y-2 lg:mt-0 mt-2">
            {secondHalf.map((item) => {
              const isOpen = !!openIds[item.id];
              return (
                <div key={item.id} className="border-b border-forest/15 py-5 text-left flex flex-col">
                  <button
                    onClick={() => toggleFaq(item.id)}
                    className="w-full flex items-center justify-between gap-4 font-sans font-medium text-[16px] text-forest hover:text-gold transition-colors focus:outline-none py-1 text-left"
                    aria-expanded={isOpen}
                    id={`faq-btn-${item.id}`}
                  >
                    <span>{item.question}</span>
                    <span className="font-display font-light text-2xl select-none flex-shrink-0 text-gold ml-2 leading-none">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                        id={`faq-answer-${item.id}`}
                      >
                        <div className="font-sans text-[14px] text-stone leading-relaxed pb-4 pt-2">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
