import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Programs({
  programs = [],
  fontClass = '',
  isMobile = false,
  isTablet = false,
  onDonateClick,
  onEditSection
}) {
  const [startIndex, setStartIndex] = useState(0);

  // Set page size dynamically based on simulated viewport width
  const pageSize = isMobile ? 1 : isTablet ? 2 : 3;
  const showCarousel = programs.length > pageSize;

  const handlePrev = () => {
    setStartIndex((prev) => (prev === 0 ? programs.length - pageSize : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev >= programs.length - pageSize ? 0 : prev + 1));
  };

  // Get visible programs (for carousel)
  const visiblePrograms = showCarousel 
    ? [...programs, ...programs].slice(startIndex, startIndex + pageSize)
    : programs;

  return (
    <section 
      id="programs" 
      className="py-16 bg-white dark:bg-slate-950 relative overflow-hidden group cursor-pointer"
      onClick={() => onEditSection('programs')}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="text-left space-y-4 max-w-2xl">
            <div className="inline-flex items-center space-x-2 bg-brand-50 dark:bg-brand-900/20 px-3 py-1 rounded-full text-brand-600 dark:text-brand-400 font-semibold text-xs tracking-wider uppercase">
              <span>What We Do</span>
            </div>
            <h2 className={`text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight ${
              fontClass === 'serif' ? 'font-serif' : 'font-display'
            }`}>
              Featured Programs
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base">
              Explore our core initiatives designed to build sustainable solutions and direct relief on the ground.
            </p>
          </div>

          {/* Carousel Controls */}
          {showCarousel && (
            <div className="flex space-x-3 mt-6 md:mt-0">
              <button 
                onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                className="w-11 h-11 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 dark:border-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center transition-all hover:scale-105"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); handleNext(); }}
                className="w-11 h-11 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 dark:border-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center transition-all hover:scale-105"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        {/* Programs Cards Grid */}
        <div className={`grid ${
          pageSize === 1 ? 'grid-cols-1' : pageSize === 2 ? 'grid-cols-2' : 'grid-cols-3'
        } gap-8`}>
          {visiblePrograms.map((program, idx) => (
            <motion.div
              key={`${program.id}-${idx}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-2xl overflow-hidden group/card shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-[520px] glow-brand"
            >
              {/* Image Container with zoom & label */}
              <div className="relative h-56 overflow-hidden flex-shrink-0">
                <img 
                  src={program.image} 
                  alt={program.title} 
                  className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
                
                {/* Dynamic Overlay badge indicating active program */}
                <div className="absolute top-4 left-4 bg-brand-500 text-white font-semibold text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-md">
                  Active Initiative
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 flex flex-col flex-grow text-left justify-between">
                <div className="space-y-3">
                  <h3 className={`text-xl sm:text-2xl font-bold text-slate-800 dark:text-white group-hover/card:text-brand-500 transition-colors ${
                    fontClass === 'serif' ? 'font-serif' : 'font-display'
                  }`}>
                    {program.title}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm line-clamp-4 leading-relaxed font-light">
                    {program.desc}
                  </p>
                </div>

                {/* Card CTA */}
                <div className="pt-6">
                  <button 
                    onClick={(e) => { e.stopPropagation(); onDonateClick(); }}
                    className="w-full py-3.5 px-4 rounded-xl bg-white dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-750 text-slate-700 dark:text-slate-250 font-semibold hover:border-brand-500 dark:hover:border-brand-500 group-hover/card:bg-brand-500 group-hover/card:text-white group-hover/card:border-brand-500 transition-all duration-300 flex items-center justify-center space-x-2 shadow-sm"
                  >
                    <Heart className="w-4 h-4 fill-transparent group-hover/card:fill-current transition-colors" />
                    <span>{program.cta || "Donate to program"}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Edit Overlay */}
      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900/80 backdrop-blur px-3 py-1.5 rounded-xl border border-slate-700 text-xs text-brand-400 font-semibold">
        Click to edit Programs
      </div>
    </section>
  );
}
