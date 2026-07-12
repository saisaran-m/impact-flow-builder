import React, { useState } from 'react';
import { Play, Maximize2, X, ChevronLeft, ChevronRight, Eye, LayoutGrid, Kanban, Film } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Gallery({
  items = [],
  fontClass = '',
  isMobile = false,
  isTablet = false,
  onEditSection
}) {
  const [layout, setLayout] = useState('masonry'); // 'grid' | 'masonry'
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openLightbox = (idx) => {
    setLightboxIndex(idx);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextItem = () => {
    setLightboxIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  const prevItem = () => {
    setLightboxIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const currentItem = lightboxIndex !== null ? items[lightboxIndex] : null;

  return (
    <section 
      id="gallery" 
      className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden group cursor-pointer"
      onClick={() => onEditSection('gallery')}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Gallery Header & Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="text-left space-y-4 max-w-2xl">
            <div className="inline-flex items-center space-x-2 bg-brand-50 dark:bg-brand-900/20 px-3 py-1 rounded-full text-brand-600 dark:text-brand-400 font-semibold text-xs tracking-wider uppercase">
              <span>Visual Gallery</span>
            </div>
            <h2 className={`text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight ${
              fontClass === 'serif' ? 'font-serif' : 'font-display'
            }`}>
              Our Work in Action
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base">
              A visual record of our active field campaigns, environmental protections, and educational workshops.
            </p>
          </div>

          {/* Layout Controller */}
          <div className="flex items-center space-x-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1.5 rounded-xl mt-6 md:mt-0 self-start md:self-auto">
            <button
              onClick={(e) => { e.stopPropagation(); setLayout('masonry'); }}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                layout === 'masonry' 
                  ? 'bg-brand-500 text-white shadow' 
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
              }`}
            >
              <Kanban className="w-3.5 h-3.5 rotate-90" />
              <span>Masonry</span>
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setLayout('grid'); }}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                layout === 'grid' 
                  ? 'bg-brand-500 text-white shadow' 
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Grid Layout</span>
            </button>
          </div>
        </div>

        {/* Gallery Items Display */}
        <div className={`transition-all duration-500 ${
          layout === 'masonry' 
            ? isMobile ? 'columns-1 gap-4 space-y-4' : isTablet ? 'columns-2 gap-6 space-y-6' : 'columns-3 gap-6 space-y-6' 
            : isMobile ? 'grid grid-cols-1 gap-4' : isTablet ? 'grid-cols-2 gap-6' : 'grid-cols-3 gap-6'
        }`}>
          {items.map((item, idx) => {
            const isTall = idx % 3 === 0; // Simulate height offsets for masonry
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                onClick={(e) => { e.stopPropagation(); openLightbox(idx); }}
                className={`relative rounded-2xl overflow-hidden shadow-sm group/gallery border border-slate-100 dark:border-slate-850 cursor-pointer glow-brand ${
                  layout === 'masonry' 
                    ? 'break-inside-avoid block' 
                    : ''
                }`}
              >
                {/* Image */}
                <img 
                  src={item.url} 
                  alt={item.title} 
                  className={`w-full object-cover transition-transform duration-500 group-hover/gallery:scale-105 ${
                    layout === 'masonry' 
                      ? isTall ? 'h-[400px]' : 'h-[250px]'
                      : 'h-[280px]'
                  }`}
                />

                {/* Hover Mask */}
                <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover/gallery:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6">
                  
                  {/* Visual Indicator (Top Right) */}
                  <div className="self-end w-9 h-9 rounded-xl bg-white/20 border border-white/25 flex items-center justify-center text-white backdrop-blur">
                    {item.type === 'video' ? <Play className="w-4 h-4 fill-white" /> : <Maximize2 className="w-4 h-4" />}
                  </div>

                  {/* Title & Type */}
                  <div className="text-left">
                    <span className="text-[10px] tracking-widest text-brand-400 font-bold uppercase">
                      {item.type === 'video' ? 'Video Snapshot' : 'Photo Journal'}
                    </span>
                    <h4 className="font-bold text-white text-base leading-tight mt-1">
                      {item.title}
                    </h4>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Lightbox Modal (Expanded view) */}
      <AnimatePresence>
        {currentItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 w-12 h-12 rounded-xl bg-white/10 border border-white/15 text-white flex items-center justify-center hover:bg-white/20 transition-all z-50"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Previous Button */}
            <button
              onClick={(e) => { e.stopPropagation(); prevItem(); }}
              className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-xl bg-white/10 border border-white/15 text-white flex items-center justify-center hover:bg-white/20 transition-all z-50"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Next Button */}
            <button
              onClick={(e) => { e.stopPropagation(); nextItem(); }}
              className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-xl bg-white/10 border border-white/15 text-white flex items-center justify-center hover:bg-white/20 transition-all z-50"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Active Image Render */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative max-w-5xl max-h-[80vh] w-full flex flex-col items-center z-45"
              onClick={(e) => e.stopPropagation()}
            >
              {currentItem.type === 'video' ? (
                <div className="relative w-full h-[50vh] md:h-[60vh] bg-black rounded-2xl overflow-hidden border border-white/10">
                  {/* Since these are mock images, we simulate video play using image or placeholder */}
                  <img src={currentItem.url} alt="" className="w-full h-full object-cover opacity-80" />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                    <Play className="w-20 h-20 text-white fill-white animate-pulse-subtle cursor-pointer" />
                  </div>
                </div>
              ) : (
                <img 
                  src={currentItem.url} 
                  alt={currentItem.title} 
                  className="rounded-2xl max-w-full max-h-[75vh] object-contain border border-white/10 shadow-2xl"
                />
              )}

              {/* Title Overlay */}
              <div className="text-center mt-6 text-white max-w-2xl px-4">
                <span className="text-xs tracking-wider text-brand-400 font-bold uppercase">
                  {currentItem.type === 'video' ? 'Video Capture' : 'Photo Log'}
                </span>
                <h3 className="text-lg md:text-xl font-bold mt-1">{currentItem.title}</h3>
                <p className="text-xs text-slate-400 mt-1">Image {lightboxIndex + 1} of {items.length}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Edit Overlay */}
      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900/80 backdrop-blur px-3 py-1.5 rounded-xl border border-slate-700 text-xs text-brand-400 font-semibold">
        Click to customize Gallery
      </div>
    </section>
  );
}
