import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Testimonials({
  testimonials = [],
  fontClass = '',
  isMobile = false,
  isTablet = false,
  onEditSection
}) {
  const [index, setIndex] = useState(0);

  if (testimonials.length === 0) return null;

  const handlePrev = () => {
    setIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  const current = testimonials[index];
  const isStacked = isMobile || isTablet;

  return (
    <section 
      id="testimonials" 
      className="py-16 bg-slate-50 dark:bg-slate-900/40 relative overflow-hidden group cursor-pointer"
      onClick={() => onEditSection('testimonials')}
    >
      <div className="absolute top-1/2 -translate-y-1/2 -left-32 w-80 h-80 bg-brand-500/5 blur-[100px] rounded-full" />
      <div className="absolute top-1/2 -translate-y-1/2 -right-32 w-80 h-80 bg-accent-500/5 blur-[100px] rounded-full" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-brand-50 dark:bg-brand-900/20 px-3 py-1 rounded-full text-brand-600 dark:text-brand-400 font-semibold text-xs tracking-wider uppercase">
            <span>Voices of Hope</span>
          </div>
          <h2 className={`text-2xl sm:text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight ${
            fontClass === 'serif' ? 'font-serif' : 'font-display'
          }`} style={{ fontSize: isMobile ? 26 : 38 }}>
            Stories from the Field
          </h2>
        </div>

        {/* Carousel Content */}
        <div className="relative">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className={`bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-xl flex ${
                isStacked ? 'flex-col' : 'flex-row'
              } items-center gap-8 relative glow-brand`}
            >
              {/* Quote Icon Background Decorative */}
              <div className="absolute top-8 right-12 text-slate-100 dark:text-slate-800 pointer-events-none opacity-50">
                <Quote className="w-24 h-24 stroke-[1px] fill-current" />
              </div>

              {/* Avatar Box */}
              <div className="flex-shrink-0 relative">
                <div className="absolute -inset-2 bg-gradient-to-tr from-brand-500 to-accent-500 rounded-2xl opacity-20 blur-sm" />
                <img 
                  src={current.photo} 
                  alt={current.name} 
                  className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl object-cover border-2 border-white dark:border-slate-800 shadow-lg relative z-10"
                />
              </div>

              {/* Text / Quote */}
              <div className="flex-grow text-center md:text-left space-y-6">
                
                {/* Rating Stars */}
                {current.rating && (
                  <div className="flex justify-center md:justify-start space-x-1">
                    {[...Array(current.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                )}

                {/* Quote Text */}
                <p className="text-lg sm:text-xl md:text-2xl font-light leading-relaxed text-slate-700 dark:text-slate-200 italic">
                  "{current.text}"
                </p>

                {/* Author Info */}
                <div>
                  <h4 className={`text-lg sm:text-xl font-bold text-slate-800 dark:text-white ${
                    fontClass === 'serif' ? 'font-serif' : 'font-display'
                  }`}>
                    {current.name}
                  </h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {current.designation} <span className="text-brand-500 dark:text-brand-400 font-semibold">•</span> {current.org}
                  </p>
                </div>

              </div>

            </motion.div>
          </AnimatePresence>

          {/* Slider Arrow Buttons (Floating overlay) */}
          <div className="flex justify-center space-x-4 mt-8 md:absolute md:top-1/2 md:-translate-y-1/2 md:w-full md:justify-between md:left-0 md:px-4 md:pointer-events-none">
            <button 
              onClick={(e) => { e.stopPropagation(); handlePrev(); }}
              className="w-12 h-12 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 dark:bg-slate-900 dark:hover:bg-slate-850 dark:border-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center shadow-lg transition-all hover:scale-105 md:pointer-events-auto md:-translate-x-6"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); handleNext(); }}
              className="w-12 h-12 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 dark:bg-slate-900 dark:hover:bg-slate-850 dark:border-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center shadow-lg transition-all hover:scale-105 md:pointer-events-auto md:translate-x-6"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2.5 mt-8">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => { e.stopPropagation(); setIndex(idx); }}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  idx === index ? 'bg-brand-500 w-6' : 'bg-slate-300 dark:bg-slate-700'
                }`}
              />
            ))}
          </div>

        </div>

      </div>

      {/* Edit Overlay */}
      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900/80 backdrop-blur px-3 py-1.5 rounded-xl border border-slate-700 text-xs text-brand-400 font-semibold">
        Click to customize Testimonials
      </div>
    </section>
  );
}
