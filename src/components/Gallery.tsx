/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { galleryImagesData } from '../data';
import { GalleryImage } from '../types';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filters = ["All", "Exterior", "Pool", "Bedrooms", "Living Area", "Views", "Celebrations"];

  // Filter images based on selected tab
  const filteredImages = activeFilter === "All"
    ? galleryImagesData
    : galleryImagesData.filter(img => img.tag === activeFilter);

  // Navigate lightbox
  const handlePrev = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex(prev => (prev !== null && prev > 0 ? prev - 1 : filteredImages.length - 1));
  };

  const handleNext = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex(prev => (prev !== null && prev < filteredImages.length - 1 ? prev + 1 : 0));
  };

  // Keyboard accessibility
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "Escape") setLightboxIndex(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredImages]);

  return (
    <section
      id="gallery"
      className="bg-mist py-24 md:py-32 border-b border-forest/10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header content */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="font-sans font-medium text-[11px] md:text-xs tracking-[0.2em] text-sage uppercase block mb-3">
            ✦ GALLERY
          </span>
          <h2 className="font-display font-[300] italic text-4xl sm:text-5xl md:text-[56px] text-forest mb-4">
            See the experience.
          </h2>
          <div className="h-[1px] w-12 bg-forest/20 mx-auto mt-4" />
        </div>

        {/* Filter Tab Pills */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 mb-16" id="gallery-filters-container">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => {
                setActiveFilter(filter);
                setLightboxIndex(null);
              }}
              className={`font-sans font-semibold text-[13px] tracking-[0.06em] px-6 py-2.5 rounded-full transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-gold text-white shadow-md scale-[1.02]'
                  : 'bg-transparent border border-white/20 text-white/80 hover:bg-white/5 hover:text-white'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Masonry Column Layout */}
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
          id="gallery-masonry"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image, listIndex) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={image.id}
                onClick={() => setLightboxIndex(listIndex)}
                className="break-inside-avoid inline-block w-full rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl relative group border border-forest/5"
                id={`gallery-item-${image.id}`}
              >
                {/* Simulated photo card via modern CSS gradients */}
                <div
                  className={`relative w-full overflow-hidden transition-transform duration-500 group-hover:scale-103`}
                  style={{
                    background: image.gradient,
                    aspectRatio: image.aspect === 'portrait' ? '3/4' : image.aspect === 'landscape' ? '4/3' : '1/1'
                  }}
                >
                  {/* Subtle shadows & geometric highlights for boutique feel */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent h-1/3 opacity-80" />
                  
                  {/* Zoom Green overlay + search icon appearing on hover */}
                  <div className="absolute inset-0 bg-mist/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30 transform scale-75 group-hover:scale-100 transition-transform duration-300">
                      <ZoomIn className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-sans font-medium text-xs text-white tracking-widest uppercase">
                      VIEW SANCTUARY
                    </span>
                  </div>

                  {/* Title and Badge */}
                  <div className="absolute bottom-5 left-5 right-5 text-white flex flex-col items-start text-left pointer-events-none group-hover:opacity-30 transition-opacity">
                    <span className="text-[10px] font-sans tracking-[0.16em] uppercase text-gold-light font-semibold mb-1">
                      {image.tag}
                    </span>
                    <h3 className="font-headings font-bold text-lg leading-tight text-white drop-shadow">
                      {image.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Dynamic Lightbox Modal */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
              className="fixed inset-0 bg-black/95 backdrop-blur-md z-[10000] flex flex-col justify-between p-4 sm:p-8"
              id="gallery-lightbox-modal"
            >
              {/* Header inside lightbox */}
              <div className="flex items-center justify-between pointer-events-none relative z-10 w-full">
                <div className="text-left text-white/70">
                  <span className="font-sans text-xs uppercase tracking-widest text-gold-light font-semibold">
                    {filteredImages[lightboxIndex].tag}
                  </span>
                  <h4 className="font-display text-xl sm:text-2xl font-light text-white mt-1">
                    {filteredImages[lightboxIndex].title}
                  </h4>
                </div>
                
                <button
                  onClick={() => setLightboxIndex(null)}
                  className="pointer-events-auto p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/15 text-white transition-colors"
                  aria-label="Close Lightbox"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Central Carousel Canvas */}
              <div className="flex-grow flex items-center justify-between relative max-w-5xl mx-auto w-full my-4">
                {/* Prev Button */}
                <button
                  onClick={handlePrev}
                  className="absolute left-2 sm:left-[-60px] z-20 p-3.5 rounded-full bg-white/5 hover:bg-white/15 text-white transition-all transform hover:scale-105 border border-white/10"
                  aria-label="Previous Image"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                {/* Main Image Gradient canvas display */}
                <motion.div
                  key={lightboxIndex}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="w-full max-h-[60vh] sm:max-h-[70vh] aspect-[4/3] rounded-xl shadow-2xl relative border border-white/10"
                  style={{ background: filteredImages[lightboxIndex].gradient }}
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Visual glow overlay inside Lightbox */}
                  <div className="absolute inset-0 opacity-20 bg-radial-gradient from-white to-transparent pointer-events-none" />
                </motion.div>

                {/* Next Button */}
                <button
                  onClick={handleNext}
                  className="absolute right-2 sm:right-[-60px] z-20 p-3.5 rounded-full bg-white/5 hover:bg-white/15 text-white transition-all transform hover:scale-105 border border-white/10"
                  aria-label="Next Image"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              {/* Bottom Carousel Stats / Indicators */}
              <div className="text-center text-white/50 font-sans text-xs tracking-widest relative z-10 py-2">
                IMAGE <span className="text-gold-light font-medium">{lightboxIndex + 1}</span> OF <span className="text-white">{filteredImages.length}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
