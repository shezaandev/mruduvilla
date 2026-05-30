/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { reviewsData } from '../data';

export default function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const autoPlayRef = useRef<(() => void) | null>(null);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % reviewsData.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + reviewsData.length) % reviewsData.length);
  };

  useEffect(() => {
    autoPlayRef.current = nextSlide;
  });

  useEffect(() => {
    if (isPaused) return;
    const play = () => {
      if (autoPlayRef.current) autoPlayRef.current();
    };
    const interval = setInterval(play, 5000);
    return () => clearInterval(interval);
  }, [isPaused]);

  // Determine how many cards to show at once
  // Desktop: 3, Tablet: 2, Mobile: 1
  // To handle this elegantly and avoid hydration issues, let's render structured lists:
  // On desktop, we display 3 items in a flex row. We shift using a transition, or simple indices.
  // Let's implement a modular view where columns are animated.
  const getVisibleIndices = () => {
    const indices = [];
    for (let i = 0; i < 3; i++) {
      indices.push((currentIndex + i) % reviewsData.length);
    }
    return indices;
  };

  const visibleIndices = getVisibleIndices();

  return (
    <section
      id="reviews"
      className="bg-ivory py-24 md:py-32 overflow-hidden border-b border-forest/10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
        
        {/* Rating Scorecard Box */}
        <div className="flex flex-col items-center mb-16" id="reviews-scorecard">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center mb-4"
          >
            <span className="font-display font-light text-gold text-6xl md:text-7xl leading-none">
              ⭐ 4.2 / 5
            </span>
            <p className="font-sans text-stone text-sm tracking-wide mt-3 uppercase font-semibold">
              Based on 9+ verified guest reviews
            </p>
          </motion.div>

          {/* Third Party platform credits */}
          <div className="flex items-center gap-2.5 font-sans text-xs tracking-widest text-stone/60 uppercase mt-2">
            <span>Google</span>
            <span>•</span>
            <span>Justdial</span>
            <span>•</span>
            <span>Booking.com</span>
          </div>

          <h2 className="font-headings font-bold text-3xl sm:text-4xl md:text-[44px] text-forest mt-8 mb-4">
            What our guests say
          </h2>
          <div className="h-[1px] w-12 bg-forest/20 mt-4 mx-auto" />
        </div>

        {/* Carousel container with hover pause triggers */}
        <div 
          className="relative px-2 max-w-6xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          id="reviews-carousel-wrapper"
        >
          {/* Main Track */}
          <div className="overflow-visible py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Card 1 - Mobile & Desktop */}
              <AnimatePresence mode="popLayout">
                {visibleIndices.map((idx, listPosition) => {
                  const review = reviewsData[idx];
                  const keyID = `review-${review.id}-${listPosition}`;
                  
                  return (
                    <motion.div
                      key={keyID}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.45 }}
                      className={`bg-[#112b1e] rounded-2xl border border-white/10 p-8 pt-12 relative flex flex-col justify-between text-left shadow-[0_4px_32px_rgba(0,0,0,0.3)] min-h-[340px] ${
                        listPosition === 1 ? 'hidden md:flex' : ''
                      } ${
                        listPosition === 2 ? 'hidden lg:flex' : ''
                      }`}
                    >
                      {/* Enormous Background quotation mark positioned absolute */}
                      <span className="font-display font-semibold italic text-8xl text-gold/10 absolute top-2 left-6 select-none pointer-events-none">
                        “
                      </span>

                      {/* Stars */}
                      <div className="flex text-gold gap-1 relative z-10 mb-5">
                        {[...Array(review.stars)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current text-gold" />
                        ))}
                      </div>

                      {/* Quote Text */}
                      <p className="font-display italic text-white/90 text-[17px] sm:text-lg leading-relaxed relative z-10 mb-8 flex-grow">
                        {review.text}
                      </p>

                      {/* Guest Credentials Meta */}
                      <div className="border-t border-white/10 pt-4">
                        <h4 className="font-sans font-semibold text-[14px] text-white">
                          {review.author}
                        </h4>
                        <p className="font-sans text-[12px] text-gold-light mt-1">
                          {review.details}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-12 w-full max-w-[200px] mx-auto z-10 relative">
            <button
              onClick={prevSlide}
              className="p-3 rounded-full hover:bg-gold hover:text-white border border-white/25 text-white/90 hover:border-gold transition-all duration-300"
              aria-label="Previous Review"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Slider Dots indicators */}
            <div className="flex gap-2">
              {reviewsData.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    currentIndex === index ? 'w-6 bg-gold' : 'bg-white/20'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="p-3 rounded-full hover:bg-gold hover:text-white border border-white/25 text-white/90 hover:border-gold transition-all duration-300"
              aria-label="Next Review"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
