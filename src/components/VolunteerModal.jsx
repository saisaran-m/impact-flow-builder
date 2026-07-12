import React, { useState } from 'react';
import { X, HandHeart, CheckCircle, Sparkles, ClipboardCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function VolunteerModal({
  isOpen,
  onClose,
  title = 'EcoShield Alliance'
}) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: 'field-ops',
    hours: '2-5'
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      interest: 'field-ops',
      hours: '2-5'
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800 text-left flex flex-col justify-between"
      >
        
        {/* Header */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-900/60">
          <div className="flex items-center space-x-2.5">
            <HandHeart className="w-5 h-5 text-brand-500" />
            <span className="font-bold text-slate-800 dark:text-white text-base">Volunteer Application</span>
          </div>
          <button 
            onClick={handleReset}
            className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-500 dark:text-slate-400"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 flex-grow">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form 
                key="form"
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <p className="text-xs text-slate-500 dark:text-slate-400 font-light leading-relaxed">
                  Join our active community on the ground. Please provide your information below, and our coordinator will reach out within 48 hours.
                </p>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Full Name</label>
                    <input 
                      type="text" 
                      required 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Jane Doe" 
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm outline-none text-slate-855 dark:text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Email Address</label>
                    <input 
                      type="email" 
                      required 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="janedoe@example.com" 
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm outline-none text-slate-855 dark:text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Phone Number</label>
                    <input 
                      type="tel" 
                      required 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="+1 (555) 019-9933" 
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm outline-none text-slate-855 dark:text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Area of Interest</label>
                    <select 
                      value={formData.interest}
                      onChange={(e) => setFormData({...formData, interest: e.target.value})}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm outline-none text-slate-700 dark:text-slate-200"
                    >
                      <option value="field-ops">Field Operations & Support</option>
                      <option value="admin">Office & Administrative Support</option>
                      <option value="tech">Digital Advocacy, Coding & Web Support</option>
                      <option value="outreach">Community Outreach & Events</option>
                      <option value="edu">Educational Instruction & Mentoring</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Availability (Hours / Week)</label>
                    <select 
                      value={formData.hours}
                      onChange={(e) => setFormData({...formData, hours: e.target.value})}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm outline-none text-slate-700 dark:text-slate-200"
                    >
                      <option value="1-2">1 - 2 hours per week</option>
                      <option value="2-5">2 - 5 hours per week</option>
                      <option value="5-10">5 - 10 hours per week</option>
                      <option value="10+">10+ hours per week (Committed)</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4">
                  <button 
                    type="submit"
                    className="w-full btn-brand py-3 rounded-xl flex items-center justify-center space-x-2 text-sm font-semibold"
                  >
                    <span>Submit Application</span>
                  </button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-10 space-y-6"
              >
                <div className="mx-auto w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500">
                  <ClipboardCheck className="w-10 h-10 animate-bounce" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center justify-center space-x-1.5">
                    <span>Application Received!</span>
                    <Sparkles className="w-5 h-5 text-amber-400 fill-amber-400" />
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm max-w-sm mx-auto font-light leading-relaxed">
                    Thank you <strong className="text-slate-800 dark:text-white">{formData.name}</strong> for stepping up to help. We have sent a validation receipt to <strong className="text-slate-800 dark:text-white">{formData.email}</strong>.
                  </p>
                  <p className="text-xs text-slate-400 font-light max-w-xs mx-auto pt-2">
                    Our Volunteer Engagement director will review your interest in <strong>{formData.interest === 'field-ops' ? 'Field Operations' : formData.interest === 'tech' ? 'Digital Advocacy' : formData.interest === 'admin' ? 'Office Support' : 'Outreach/Education'}</strong> and call you shortly.
                  </p>
                </div>

                <div className="pt-4">
                  <button
                    onClick={handleReset}
                    className="w-full btn-outline py-2.5 rounded-xl text-sm font-semibold"
                  >
                    Close Window
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </motion.div>
    </div>
  );
}
