import React, { useState } from 'react';
import { Mail, Sparkles, Send, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CallToAction({
  fontClass = '',
  isMobile = false,
  isTablet = false,
  onDonateClick,
  onVolunteerClick,
  onEditSection
}) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section 
      id="cta" 
      className="py-16 bg-white dark:bg-slate-950 relative overflow-hidden group cursor-pointer"
      onClick={() => onEditSection('cta')}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Banner Box */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-tr from-brand-600 to-accent-600 dark:from-brand-900/60 dark:to-accent-900/60 p-8 sm:p-12 md:p-16 text-white text-center border border-white/10 shadow-2xl glow-accent">
          
          {/* Starry Ambient Lights */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.1),transparent)] pointer-events-none" />
          <div className="absolute -top-12 -left-12 w-48 h-48 bg-white/5 rounded-full blur-xl pointer-events-none" />
          <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-white/5 rounded-full blur-xl pointer-events-none" />

          <div className="max-w-3xl mx-auto space-y-8 relative z-10">
            
            {/* Header Icon */}
            <div className="mx-auto w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center backdrop-blur">
              <Sparkles className="w-5 h-5 text-accent-300" />
            </div>

            {/* Title & Copy */}
            <div className="space-y-4">
              <h2 className={`text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight ${
                fontClass === 'serif' ? 'font-serif' : 'font-display'
              }`}>
                Ready to Make a Difference?
              </h2>
              <p className="text-slate-100/80 text-base sm:text-lg max-w-xl mx-auto font-light">
                Whether you donate, volunteer your skills, or subscribe to our field letters, your support directly funds life-saving initiatives.
              </p>
            </div>

            {/* Actions Grid */}
            <div className="flex flex-wrap items-center justify-center gap-4 py-2">
              <button 
                onClick={(e) => { e.stopPropagation(); onDonateClick(); }}
                className="px-8 py-4 rounded-xl bg-white hover:bg-slate-50 text-brand-700 font-bold shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-350"
              >
                Donate Now
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); onVolunteerClick(); }}
                className="px-6 py-4 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/15 hover:border-white/35 font-semibold backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
              >
                Become a Volunteer
              </button>
            </div>

            {/* Divider */}
            <div className="flex items-center justify-center space-x-4 max-w-md mx-auto">
              <div className="h-[1px] bg-white/10 flex-grow" />
              <span className="text-xs uppercase tracking-widest text-slate-200/50 font-bold">Or Stay Informed</span>
              <div className="h-[1px] bg-white/10 flex-grow" />
            </div>

            {/* Interactive Newsletter Form */}
            <div className="max-w-md mx-auto">
              <AnimatePresence mode="wait">
                {!subscribed ? (
                  <motion.form 
                    key="form"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    onSubmit={handleSubmit}
                    onClick={(e) => e.stopPropagation()}
                    className="flex flex-col sm:flex-row items-stretch bg-white/10 border border-white/15 p-1.5 rounded-2xl backdrop-blur-sm gap-2"
                  >
                    <div className="flex items-center px-3 py-2 flex-grow">
                      <Mail className="w-5 h-5 text-slate-200/75 mr-2" />
                      <input 
                        type="email" 
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address" 
                        className="bg-transparent border-none text-sm focus:ring-0 text-white placeholder-slate-200/60 w-full outline-none"
                      />
                    </div>
                    <button 
                      type="submit" 
                      className="bg-white text-slate-900 px-5 py-3 rounded-xl font-semibold flex items-center justify-center space-x-1.5 hover:bg-slate-100 transition-colors shadow"
                    >
                      <span>Subscribe</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white/10 border border-brand-400/30 py-4 px-6 rounded-2xl backdrop-blur-sm flex items-center justify-center space-x-2 text-white font-medium"
                  >
                    <Check className="w-5 h-5 text-accent-300" />
                    <span>Welcome! You've subscribed to our updates.</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

        </div>

      </div>

      {/* Edit Overlay */}
      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900/80 backdrop-blur px-3 py-1.5 rounded-xl border border-slate-700 text-xs text-brand-400 font-semibold">
        Click to customize Call to Action
      </div>
    </section>
  );
}
