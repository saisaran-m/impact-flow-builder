import React, { useState } from 'react';
import { Menu, X, Search, Heart, ShieldAlert, Sparkles } from 'lucide-react';

export default function NavigationHeader({ 
  title, 
  themeClass, 
  fontClass,
  isSticky = true, 
  isMobile = false,
  isTablet = false,
  onDonateClick, 
  onVolunteerClick,
  showSearch = true,
  onEditSection
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Determine actual responsive layout simulation
  const showDesktopNav = !isMobile && !isTablet;
  const showMobileNav = isMobile || isTablet;

  return (
    <header className={`w-full z-40 transition-all duration-300 ${
      isSticky ? 'sticky top-0 shadow-md' : 'relative'
    } bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-100 dark:border-slate-800`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo / Brand Name */}
          <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => onEditSection('nav')}>
            <div className="w-10 h-10 rounded-xl bg-brand-500 flex items-center justify-center text-white shadow-lg shadow-brand-500/20 group-hover:scale-105 transition-transform duration-300">
              <Heart className="w-5 h-5 fill-white/20" />
            </div>
            <span className={`text-xl font-bold tracking-tight text-slate-800 dark:text-white ${
              fontClass === 'serif' ? 'font-serif' : 'font-display'
            }`}>
              {title}
            </span>
          </div>

          {/* Desktop Nav Items */}
          {showDesktopNav && (
            <nav className="flex items-center space-x-8">
              <a href="#about" className="text-sm font-medium text-slate-600 hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-400 transition-colors py-2 relative group">
                About Us
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a href="#programs" className="text-sm font-medium text-slate-600 hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-400 transition-colors py-2 relative group">
                Programs
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a href="#testimonials" className="text-sm font-medium text-slate-600 hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-400 transition-colors py-2 relative group">
                Stories
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a href="#gallery" className="text-sm font-medium text-slate-600 hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-400 transition-colors py-2 relative group">
                Gallery
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a href="#news" className="text-sm font-medium text-slate-600 hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-400 transition-colors py-2 relative group">
                News
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            </nav>
          )}

          {/* Action Buttons (Desktop) */}
          {showDesktopNav && (
            <div className="flex items-center space-x-4">
              {showSearch && (
                <div className="relative">
                  {searchOpen ? (
                    <div className="flex items-center bg-slate-50 dark:bg-slate-800 rounded-xl px-3 py-1.5 border border-slate-200 dark:border-slate-700 animate-scale-in">
                      <input 
                        type="text" 
                        placeholder="Search..." 
                        className="bg-transparent border-none text-xs focus:ring-0 text-slate-700 dark:text-white placeholder-slate-400 w-36 outline-none"
                      />
                      <X className="w-4 h-4 text-slate-400 cursor-pointer" onClick={() => setSearchOpen(false)} />
                    </div>
                  ) : (
                    <button 
                      onClick={() => setSearchOpen(true)}
                      className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-all"
                    >
                      <Search className="w-5 h-5" />
                    </button>
                  )}
                </div>
              )}
              
              <button 
                onClick={onVolunteerClick}
                className="text-sm font-semibold px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                Volunteer
              </button>
              <button 
                onClick={onDonateClick}
                className="btn-accent text-sm font-semibold !px-5 !py-2.5 flex items-center space-x-2"
              >
                <Heart className="w-4 h-4 fill-current" />
                <span>Donate Now</span>
              </button>
            </div>
          )}

          {/* Mobile Menu Toggle (Simulated Mobile layout) */}
          {showMobileNav && (
            <div className="flex items-center space-x-2">
              <button 
                onClick={onDonateClick}
                className="btn-accent text-[11px] font-semibold !px-3 !py-1.5 flex items-center space-x-1"
              >
                <Heart className="w-3 h-3 fill-current" />
                <span>Donate</span>
              </button>
              <button 
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-xl text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          )}

        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {showMobileNav && isOpen && (
        <div className="border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-2 pb-6 space-y-3 animate-slide-down">
          <a 
            href="#about" 
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-brand-500"
          >
            About Us
          </a>
          <a 
            href="#programs" 
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-brand-500"
          >
            Programs
          </a>
          <a 
            href="#testimonials" 
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-brand-500"
          >
            Stories
          </a>
          <a 
            href="#gallery" 
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-brand-500"
          >
            Gallery
          </a>
          <a 
            href="#news" 
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-brand-500"
          >
            News
          </a>
          
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col space-y-3 px-3">
            <button 
              onClick={() => { setIsOpen(false); onVolunteerClick(); }}
              className="w-full text-center py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-semibold"
            >
              Volunteer
            </button>
            <button 
              onClick={() => { setIsOpen(false); onDonateClick(); }}
              className="w-full btn-accent justify-center flex items-center space-x-2 text-center py-2.5 rounded-xl"
            >
              <Heart className="w-4 h-4 fill-current" />
              <span>Donate Now</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
