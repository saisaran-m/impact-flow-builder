import React from 'react';
import { ArrowRight, ShieldCheck, Award, Eye } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AboutOrganization({
  title = '',
  text = '',
  image = '',
  themeClass = '',
  fontClass = '',
  isMobile = false,
  isTablet = false,
  onEditSection
}) {
  const isStacked = isMobile || isTablet;

  return (
    <section 
      id="about" 
      className="py-16 bg-slate-50 dark:bg-slate-900/40 relative overflow-hidden group cursor-pointer"
      onClick={() => onEditSection('about')}
    >
      {/* Decorative Blur Spheres */}
      <div className="absolute top-1/4 -left-1/4 w-96 h-96 rounded-full bg-brand-500/10 blur-[100px]" />
      <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 rounded-full bg-accent-500/10 blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`grid ${isStacked ? 'grid-cols-1 gap-10' : 'grid-cols-2 gap-16'} items-center`}>
          
          {/* Visual Side (Image/Glow) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-tr from-brand-500 to-accent-500 rounded-3xl opacity-10 blur-xl group-hover:opacity-20 transition-opacity duration-500" />
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800">
              <img 
                src={image} 
                alt="About our Non-Profit" 
                className="w-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
                style={{ height: isMobile ? 260 : 400 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              
              {/* Overlay Badge */}
              {!isMobile && (
                <div className="absolute bottom-6 left-6 right-6 glass p-6 rounded-xl border border-white/10 text-white flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-500 flex items-center justify-center flex-shrink-0">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">Certified RNPO Member</h4>
                    <p className="text-xs text-slate-300">Audited transparency, trusted stewardship</p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-6 text-left"
          >
            <div className="inline-flex items-center space-x-2 bg-brand-50 dark:bg-brand-900/20 px-3 py-1 rounded-full text-brand-600 dark:text-brand-400 font-semibold text-xs tracking-wider uppercase">
              <span>Who We Are</span>
            </div>

            <h2 className={`text-2xl sm:text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight ${
              fontClass === 'serif' ? 'font-serif' : 'font-display'
            }`} style={{ fontSize: isMobile ? 26 : 38 }}>
              {title}
            </h2>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-350 leading-relaxed font-light">
              {text}
            </p>

            {/* Core Values / Strengths */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4">
              <div className="flex items-start space-x-3">
                <div className="w-5 h-5 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center flex-shrink-0 mt-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h5 className="font-semibold text-sm text-slate-800 dark:text-slate-200">100% Transparent</h5>
                  <p className="text-xs text-slate-500">Every dollar tracked publically</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-5 h-5 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center flex-shrink-0 mt-1">
                  <Eye className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h5 className="font-semibold text-sm text-slate-800 dark:text-slate-200">Direct Delivery</h5>
                  <p className="text-xs text-slate-500">We work directly on the ground</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <a 
                href="#programs" 
                className="btn-brand flex items-center space-x-2 text-sm"
              >
                <span>Explore Our Programs</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a 
                href="#news" 
                className="btn-outline flex items-center space-x-2 text-sm dark:!border-slate-800 dark:hover:!border-slate-700"
              >
                <span>Read Latest Updates</span>
              </a>
            </div>
          </motion.div>

        </div>
      </div>
      
      {/* Edit Overlay */}
      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900/80 backdrop-blur px-3 py-1.5 rounded-xl border border-slate-700 text-xs text-brand-400 font-semibold">
        Click to customize About Us section
      </div>
    </section>
  );
}
