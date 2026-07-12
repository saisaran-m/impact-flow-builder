import React, { useState } from 'react';
import { Calendar, ArrowRight, X, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LatestNews({
  news = [],
  fontClass = '',
  isMobile = false,
  isTablet = false,
  onEditSection
}) {
  const [activeArticle, setActiveArticle] = useState(null);

  return (
    <section 
      id="news" 
      className="py-16 bg-slate-50 dark:bg-slate-900/40 relative overflow-hidden group cursor-pointer"
      onClick={() => onEditSection('news')}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-brand-50 dark:bg-brand-900/20 px-3 py-1 rounded-full text-brand-600 dark:text-brand-400 font-semibold text-xs tracking-wider uppercase">
            <span>News & Updates</span>
          </div>
          <h2 className={`text-2xl sm:text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight ${
            fontClass === 'serif' ? 'font-serif' : 'font-display'
          }`} style={{ fontSize: isMobile ? 26 : 38 }}>
            Latest from the Press
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base">
            Stay informed with our recent announcements and community events.
          </p>
        </div>

        {/* News Grid */}
        <div className={`grid ${isMobile ? 'grid-cols-1 gap-6' : 'grid-cols-2 gap-8'} max-w-5xl mx-auto`}>
          {news.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              onClick={(e) => { e.stopPropagation(); setActiveArticle(item); }}
              className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col sm:flex-row group/card cursor-pointer glow-brand"
            >
              {/* Image */}
              <div className="relative w-full sm:w-44 h-48 sm:h-auto overflow-hidden flex-shrink-0">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20" />
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col justify-between text-left flex-grow">
                <div className="space-y-3">
                  
                  {/* Date Metadata */}
                  <div className="flex items-center space-x-1.5 text-xs text-slate-400 dark:text-slate-500 font-medium">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{item.date}</span>
                  </div>

                  <h3 className={`text-lg font-bold text-slate-800 dark:text-white group-hover/card:text-brand-500 transition-colors leading-snug line-clamp-2 ${
                    fontClass === 'serif' ? 'font-serif' : 'font-display'
                  }`}>
                    {item.title}
                  </h3>

                  <p className="text-slate-500 dark:text-slate-450 text-xs sm:text-sm line-clamp-3 leading-relaxed font-light">
                    {item.summary}
                  </p>

                </div>

                <div className="pt-4 flex items-center text-xs font-bold text-brand-600 dark:text-brand-400 space-x-1 group-hover/card:space-x-2 transition-all">
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Slide Drawer Article Modal */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-end"
            onClick={() => setActiveArticle(null)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-full max-w-lg h-full bg-white dark:bg-slate-900 shadow-2xl p-8 overflow-y-auto flex flex-col justify-between text-left border-l border-slate-100 dark:border-slate-800"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="space-y-6">
                
                {/* Close & Header */}
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2 text-xs font-semibold text-slate-400">
                    <Calendar className="w-4 h-4" />
                    <span>Published {activeArticle.date}</span>
                  </div>
                  <button 
                    onClick={() => setActiveArticle(null)}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-500 dark:text-slate-400 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Cover Image */}
                <div className="h-60 rounded-xl overflow-hidden shadow">
                  <img src={activeArticle.image} alt="" className="w-full h-full object-cover" />
                </div>

                {/* Article Copy */}
                <div className="space-y-4">
                  <span className="bg-brand-50 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400 text-[10px] tracking-wider uppercase px-2.5 py-1 rounded font-bold">
                    Official Press Release
                  </span>
                  <h3 className={`text-2xl font-bold text-slate-900 dark:text-white ${
                    fontClass === 'serif' ? 'font-serif' : 'font-display'
                  }`}>
                    {activeArticle.title}
                  </h3>
                  
                  <div className="text-slate-650 dark:text-slate-350 text-sm sm:text-base leading-relaxed space-y-4 font-light">
                    <p className="font-medium text-slate-800 dark:text-slate-200">
                      {activeArticle.summary}
                    </p>
                    <p>
                      This initiative marks a milestone in our organization's ongoing history. Working in tandem with municipal leaders and regional volunteers, our engineering and planning units successfully executed this project within budget and schedule directives.
                    </p>
                    <p>
                      As part of our commitment to transparent stewardship, 100% of the funds sourced from private donations were spent directly on procurement, equipment deployment, and on-site training. We thank our global donor community for making this campaign a reality.
                    </p>
                  </div>
                </div>

              </div>

              {/* Modal Footer (Donate prompt) */}
              <div className="pt-8 border-t border-slate-100 dark:border-slate-800 mt-12 flex flex-col space-y-3">
                <p className="text-xs text-slate-400 italic">Inspired by this story? Help us fund similar campaigns around the world.</p>
                <button 
                  onClick={() => { setActiveArticle(null); }}
                  className="w-full btn-brand py-3 rounded-xl flex items-center justify-center space-x-2 text-sm font-semibold"
                >
                  <Heart className="w-4 h-4 fill-current" />
                  <span>Support Similar Causes</span>
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Edit Overlay */}
      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900/80 backdrop-blur px-3 py-1.5 rounded-xl border border-slate-700 text-xs text-brand-400 font-semibold">
        Click to customize News articles
      </div>
    </section>
  );
}
