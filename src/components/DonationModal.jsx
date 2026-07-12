import React, { useState } from 'react';
import { X, Heart, CreditCard, Shield, CheckCircle, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function DonationModal({
  isOpen,
  onClose,
  cause = 'environment',
  title = 'EcoShield Alliance'
}) {
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState(50);
  const [frequency, setFrequency] = useState('one-time');
  const [customAmount, setCustomAmount] = useState('');
  
  if (!isOpen) return null;

  // Impact messages based on cause & donation amount
  const getImpactMessage = (val) => {
    const num = parseFloat(val) || 0;
    if (cause === 'environment') {
      if (num < 20) return `Plants ${Math.floor(num/5) || 1} native tree saplings to rebuild local carbon sinks.`;
      if (num < 50) return `Removes ${Math.floor(num/2)}kg of microplastics and fishing nets from coral reefs.`;
      if (num < 100) return `Sponsors ${Math.floor(num/50)} canopy bridge crossings for endangered tree-dwellers.`;
      if (num < 250) return `Secures satellite monitoring systems for ${Math.floor(num/100)} acres of wilderness.`;
      return `Funds field training, radios, and safety gear for ${Math.floor(num/250)} indigenous forest rangers.`;
    } else if (cause === 'humanitarian') {
      if (num < 20) return `Provides ${Math.floor(num/3)} emergency high-protein nutrition packs to refugees.`;
      if (num < 50) return `Equips families in relief camps with ${Math.floor(num/25)} complete sanitized hygiene kits.`;
      if (num < 100) return `Sponsors ${Math.floor(num/50)} medical visits and checkups at mobile health outposts.`;
      if (num < 250) return `Constructs solar-powered clean water filtration kiosks for ${Math.floor(num/10)} households.`;
      return `Deploys ${Math.floor(num/250)} disaster shelter packages (tents, stove, sleeping bags) to families.`;
    } else if (cause === 'education') {
      if (num < 20) return `Sponsors notebooks, textbooks, and drawing supplies for ${Math.floor(num/5)} students.`;
      if (num < 50) return `Covers monthly school bus fares and transportation stipends for ${Math.floor(num/25)} girls.`;
      if (num < 100) return `Sponsors ${Math.floor(num/50)} teenager's full tuition for our weekend STEM coding camp.`;
      if (num < 250) return `Deploys ${Math.floor(num/100)} offline learning servers preloaded with math/science modules.`;
      return `Sponsors all-inclusive secondary academy academic scholarships for ${Math.floor(num/250)} students.`;
    } else { // animal
      if (num < 20) return `Provides 2 days of specialized replacement milk formula for orphaned animal babies.`;
      if (num < 50) return `Provides crucial rabies and safety vaccinations for ${Math.floor(num/10)} forest creatures.`;
      if (num < 100) return `Funds emergency wing splints and orthopaedic rehab for ${Math.floor(num/50)} raptors/hawks.`;
      if (num < 250) return `Backs ${Math.floor(num/100)} scent-hound patrol shifts to track down illegal poacher snares.`;
      return `Sponsors surgical tools, anesthetics, and vet labor for ${Math.floor(num/250)} major wildlife rescues.`;
    }
  };

  const presets = [10, 25, 50, 100, 250, 500];

  const handlePresetSelect = (val) => {
    setAmount(val);
    setCustomAmount('');
  };

  const handleCustomChange = (e) => {
    const val = e.target.value;
    setCustomAmount(val);
    setAmount(val ? parseFloat(val) : 0);
  };

  const handleNextStep = () => {
    if (amount <= 0) return;
    if (step < 3) setStep(step + 1);
  };

  const handlePrevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleReset = () => {
    setStep(1);
    setAmount(50);
    setFrequency('one-time');
    setCustomAmount('');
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
            <Heart className="w-5 h-5 text-accent-500 fill-accent-500/20" />
            <span className="font-bold text-slate-800 dark:text-white text-base">Support {title}</span>
          </div>
          <button 
            onClick={handleReset}
            className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-500 dark:text-slate-400"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Step Indicators */}
        <div className="px-6 pt-4 flex items-center space-x-2">
          {[1, 2, 3].map((s) => (
            <div 
              key={s} 
              className={`h-1 flex-grow rounded-full transition-all duration-300 ${
                s <= step ? 'bg-accent-500' : 'bg-slate-200 dark:bg-slate-800'
              }`}
            />
          ))}
        </div>

        {/* Body content */}
        <div className="p-6 flex-grow">
          <AnimatePresence mode="wait">
            
            {/* Step 1: Select Amount */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                {/* Frequency Selector */}
                <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                  <button
                    onClick={() => setFrequency('one-time')}
                    className={`flex-grow py-2 rounded-lg text-xs font-semibold transition-all ${
                      frequency === 'one-time' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500'
                    }`}
                  >
                    Give Once
                  </button>
                  <button
                    onClick={() => setFrequency('monthly')}
                    className={`flex-grow py-2 rounded-lg text-xs font-semibold transition-all ${
                      frequency === 'monthly' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500'
                    }`}
                  >
                    Give Monthly
                  </button>
                </div>

                {/* presets grid */}
                <div className="grid grid-cols-3 gap-3">
                  {presets.map((val) => (
                    <button
                      key={val}
                      onClick={() => handlePresetSelect(val)}
                      className={`py-3 rounded-xl font-bold text-sm transition-all border ${
                        amount === val && !customAmount
                          ? 'bg-accent-500 border-accent-500 text-white shadow-lg shadow-accent-500/20'
                          : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700 dark:bg-slate-800 dark:border-slate-750 dark:text-slate-200 dark:hover:bg-slate-750'
                      }`}
                    >
                      ${val}
                    </button>
                  ))}
                </div>

                {/* Custom Amount Input */}
                <div className="relative flex items-center bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 rounded-xl px-4 py-3">
                  <span className="text-slate-400 dark:text-slate-500 font-bold mr-2 text-base">$</span>
                  <input
                    type="number"
                    min="1"
                    placeholder="Enter custom amount"
                    value={customAmount}
                    onChange={handleCustomChange}
                    className="bg-transparent border-none focus:ring-0 text-sm font-bold text-slate-800 dark:text-white placeholder-slate-400 w-full outline-none"
                  />
                  <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase">USD</span>
                </div>

                {/* Impact Indicator Panel */}
                <div className="p-4 rounded-2xl bg-brand-50/50 dark:bg-brand-900/10 border border-brand-100 dark:border-brand-900/20 text-slate-700 dark:text-slate-350 text-xs sm:text-sm flex items-start space-x-3.5 shadow-sm">
                  <Heart className="w-5 h-5 text-brand-600 dark:text-brand-400 flex-shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <span className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[10px]">Your Direct Impact:</span>
                    <p className="font-light italic text-slate-600 dark:text-slate-300">
                      "{getImpactMessage(amount)}"
                    </p>
                  </div>
                </div>

              </motion.div>
            )}

            {/* Step 2: Payment Details */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div className="text-center py-2">
                  <span className="text-2xl font-extrabold text-slate-900 dark:text-white">${amount}</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 ml-1 uppercase">
                    {frequency === 'monthly' ? '/ month' : 'one-time'}
                  </span>
                </div>

                {/* Form Fields */}
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">First Name</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="John" 
                        className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 px-3 py-2 rounded-xl text-xs outline-none text-slate-800 dark:text-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Last Name</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="Doe" 
                        className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 px-3 py-2 rounded-xl text-xs outline-none text-slate-800 dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Email Address</label>
                    <input 
                      type="email" 
                      required 
                      placeholder="johndoe@example.com" 
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 px-3 py-2 rounded-xl text-xs outline-none text-slate-800 dark:text-white"
                    />
                  </div>

                  {/* Simulated Card Number */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Card details</label>
                    <div className="relative flex items-center bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 rounded-xl px-3.5 py-2">
                      <CreditCard className="w-4 h-4 text-slate-400 mr-2" />
                      <input 
                        type="text" 
                        placeholder="4242 4242 4242 4242" 
                        className="bg-transparent border-none text-xs focus:ring-0 text-slate-800 dark:text-white placeholder-slate-400 w-full outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Expiry Date</label>
                      <input 
                        type="text" 
                        placeholder="MM / YY" 
                        className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 px-3 py-2 rounded-xl text-xs outline-none text-slate-800 dark:text-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">CVC</label>
                      <input 
                        type="password" 
                        maxLength="3"
                        placeholder="•••" 
                        className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 px-3 py-2 rounded-xl text-xs outline-none text-slate-800 dark:text-white"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2 text-[10px] text-slate-400 justify-center pt-2">
                  <Shield className="w-3.5 h-3.5 text-brand-500" />
                  <span>Secured with 256-Bit SSL encryption encryption</span>
                </div>
              </motion.div>
            )}

            {/* Step 3: Thank you! */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-8 space-y-6"
              >
                <div className="mx-auto w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500">
                  <CheckCircle className="w-10 h-10 animate-bounce" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center justify-center space-x-1.5">
                    <span>Thank You for Giving!</span>
                    <Sparkles className="w-5 h-5 text-amber-400 fill-amber-400" />
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm max-w-sm mx-auto font-light">
                    Your contribution of <strong className="text-slate-800 dark:text-white">${amount}</strong> has been successfully processed. An official receipt has been dispatched to your email address.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-750 italic max-w-xs mx-auto">
                  "{getImpactMessage(amount)}"
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* Footer buttons */}
        <div className="p-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/60">
          {step > 1 && step < 3 ? (
            <button
              onClick={handlePrevStep}
              className="text-xs font-semibold px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Back
            </button>
          ) : (
            <span />
          )}

          {step < 3 ? (
            <button
              onClick={handleNextStep}
              disabled={amount <= 0}
              className={`btn-accent text-sm font-semibold !px-6 !py-2.5 ${
                amount <= 0 ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {step === 1 ? 'Select Payment' : 'Complete Donation'}
            </button>
          ) : (
            <button
              onClick={handleReset}
              className="w-full btn-brand text-sm font-semibold py-2.5 text-center"
            >
              Close Window
            </button>
          )}
        </div>

      </motion.div>
    </div>
  );
}
