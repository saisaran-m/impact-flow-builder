import React, { useState, useEffect, useRef } from 'react';
import { Users, Shield, Compass, BookOpen, HandHeart, Globe2 } from 'lucide-react';
import { motion, useInView } from 'framer-motion';

function AnimatedCounter({ value, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    // Parse the number out of strings like "140K+", "$4.8M", "1.2 Million", "8,340"
    const cleanedString = value.replace(/[^0-9.]/g, '');
    const target = parseFloat(cleanedString);
    if (isNaN(target)) {
      // If it has no numeric parts (just text), display it directly
      setCount(value);
      return;
    }

    // Determine decimal places
    const dotIndex = cleanedString.indexOf('.');
    const decimals = dotIndex === -1 ? 0 : cleanedString.length - dotIndex - 1;

    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Easing out cubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const current = easeProgress * target;
      
      // Format number to matching decimals
      const formatted = current.toFixed(decimals);
      
      // Put back original signs/letters: e.g. "$", "K+", "M", "," etc.
      let result = value;
      if (value.includes('$')) {
        result = '$' + formatted;
      } else {
        result = formatted;
      }
      
      // Append suffixes
      if (value.toLowerCase().includes('k')) result += 'K';
      if (value.toLowerCase().includes('m')) result += 'M';
      if (value.toLowerCase().includes('+')) result += '+';
      if (value.toLowerCase().includes('million')) result += ' Million';
      if (value.toLowerCase().includes('served')) result += ' Served';

      setCount(result);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(value); // snap to final exact string
      }
    };

    window.requestAnimationFrame(step);
  }, [value, duration, isInView]);

  return <span ref={ref}>{count}</span>;
}

export default function ImpactStatistics({
  stats = {},
  themeClass = '',
  fontClass = '',
  isMobile = false,
  isTablet = false,
  onEditSection
}) {
  
  // Icon mapper
  const statIcons = [
    { key: 'beneficiaries', label: 'Beneficiaries Served', icon: Users, color: 'text-emerald-500 bg-emerald-500/10' },
    { key: 'volunteers', label: 'Active Volunteers', icon: HandHeart, color: 'text-amber-500 bg-amber-500/10' },
    { key: 'campaigns', label: 'Active Campaigns', icon: Compass, color: 'text-rose-500 bg-rose-500/10' },
    { key: 'projects', label: 'Completed Projects', icon: BookOpen, color: 'text-indigo-500 bg-indigo-500/10' },
    { key: 'funds', label: 'Funds Raised', icon: Shield, color: 'text-brand-500 bg-brand-500/10' },
    { key: 'countries', label: 'Countries Reached', icon: Globe2, color: 'text-teal-500 bg-teal-500/10' }
  ];

  // Limit to 4 stats in mobile view to keep it clean and prevent massive vertical scrolling
  const visibleStats = isMobile ? statIcons.slice(0, 4) : statIcons;

  return (
    <section 
      id="stats" 
      className="py-16 bg-slate-900 text-white relative overflow-hidden group cursor-pointer"
      onClick={() => onEditSection('stats')}
    >
      {/* Dynamic starry overlay background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.15),rgba(255,255,255,0))]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-brand-500/15 border border-brand-500/25 px-3 py-1 rounded-full text-brand-400 font-semibold text-xs tracking-wider uppercase">
            <span>Our Impact in Numbers</span>
          </div>
          <h2 className={`text-2xl sm:text-3xl md:text-5xl font-extrabold tracking-tight ${
            fontClass === 'serif' ? 'font-serif' : 'font-display'
          }`} style={{ fontSize: isMobile ? 26 : 38 }}>
            Stewardship in Action
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            We hold ourselves accountable to supporters. Here is the cumulative impact of our efforts.
          </p>
        </div>

        {/* Stats Grid */}
        <div className={`grid ${
          isMobile ? 'grid-cols-1 gap-4' : isTablet ? 'grid-cols-2 gap-6' : 'grid-cols-3 gap-6 sm:gap-8'
        }`}>
          {visibleStats.map((stat, index) => {
            const rawVal = stats[stat.key] || '0';
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass p-6 sm:p-8 rounded-2xl border border-white/5 hover:border-brand-500/30 hover:bg-white/5 transition-all duration-300 group/item flex flex-col items-center text-center glow-brand"
              >
                {/* Icon wrapper */}
                <div className={`w-12 sm:w-14 h-12 sm:h-14 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover/item:scale-110 ${stat.color}`}>
                  <Icon className="w-6 sm:h-6 h-6 sm:w-6" />
                </div>
                
                {/* Number */}
                <div className={`text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mb-2 font-display`}>
                  <AnimatedCounter value={rawVal} />
                </div>
                
                {/* Label */}
                <span className="text-slate-400 text-xs sm:text-sm font-medium tracking-wide uppercase">
                  {stat.label}
                </span>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Edit Overlay */}
      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-950/80 backdrop-blur px-3 py-1.5 rounded-xl border border-slate-800 text-xs text-brand-400 font-semibold">
        Click to customize Statistics data
      </div>
    </section>
  );
}
