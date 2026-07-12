import React from 'react';
import { Heart, Mail, Phone, MapPin, HeartHandshake } from 'lucide-react';

export default function Footer({
  title = '',
  fontClass = '',
  isMobile = false,
  isTablet = false,
  onEditSection
}) {
  return (
    <footer 
      className="bg-slate-950 text-slate-400 border-t border-slate-900 pt-16 pb-10 cursor-pointer group relative"
      onClick={() => onEditSection('footer')}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid ${
          isMobile ? 'grid-cols-1 gap-8' : isTablet ? 'grid-cols-2 gap-10' : 'grid-cols-4 gap-12'
        } mb-16 text-left`}>
          
          {/* Brand Col */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-brand-500 flex items-center justify-center text-white">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <span className={`text-xl font-bold tracking-tight text-white ${
                fontClass === 'serif' ? 'font-serif' : 'font-display'
              }`}>
                {title}
              </span>
            </div>
            <p className="text-sm font-light text-slate-400 leading-relaxed">
              Empowering registered non-profit organizations with beautiful, high-converting digital interfaces to maximize global impact.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-brand-500 hover:text-white transition-all duration-300 flex items-center justify-center">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-brand-500 hover:text-white transition-all duration-300 flex items-center justify-center">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/></svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-brand-500 hover:text-white transition-all duration-300 flex items-center justify-center">
                <svg className="w-4 h-4 stroke-current fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-brand-500 hover:text-white transition-all duration-300 flex items-center justify-center">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.518 0-9.388.507a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.87.507 9.388.507 9.388.507s7.518 0 9.388-.507a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-6">Quick Links</h4>
            <ul className="space-y-3.5 text-sm">
              <li>
                <a href="#about" className="hover:text-white hover:underline transition-colors font-light">About Our Mission</a>
              </li>
              <li>
                <a href="#programs" className="hover:text-white hover:underline transition-colors font-light">Featured Initiatives</a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-white hover:underline transition-colors font-light">Field Stories</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white hover:underline transition-colors font-light">Image Journal</a>
              </li>
              <li>
                <a href="#news" className="hover:text-white hover:underline transition-colors font-light">Latest Press</a>
              </li>
            </ul>
          </div>

          {/* Programs Area */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-6">Programs</h4>
            <ul className="space-y-3.5 text-sm">
              <li>
                <a href="#programs" className="hover:text-white transition-colors font-light">Reforestation & Carbon Sink</a>
              </li>
              <li>
                <a href="#programs" className="hover:text-white transition-colors font-light">Marine Seeding Protection</a>
              </li>
              <li>
                <a href="#programs" className="hover:text-white transition-colors font-light">Emergency Shelter Packs</a>
              </li>
              <li>
                <a href="#programs" className="hover:text-white transition-colors font-light">Solar Well Operations</a>
              </li>
              <li>
                <a href="#programs" className="hover:text-white transition-colors font-light">STEM Digital Literacy Labs</a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-5 text-sm">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-2">Get in touch</h4>
            <div className="flex items-start space-x-3.5">
              <MapPin className="w-5 h-5 text-brand-500 flex-shrink-0 mt-0.5" />
              <span className="font-light text-slate-400">100 Crowdera Way, Suite 500, San Francisco, CA 94103</span>
            </div>
            <div className="flex items-center space-x-3.5">
              <Phone className="w-5 h-5 text-brand-500 flex-shrink-0" />
              <span className="font-light text-slate-400">+1 (800) 555-HELP</span>
            </div>
            <div className="flex items-center space-x-3.5">
              <Mail className="w-5 h-5 text-brand-500 flex-shrink-0" />
              <span className="font-light text-slate-400">stewardship@crowdera-rnpo.org</span>
            </div>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-600 gap-4">
          <p>© 2026 {title}. All rights reserved. Registered 501(c)(3) Non-Profit Entity.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Financial Disclosures</a>
          </div>
        </div>

      </div>

      {/* Edit Overlay */}
      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900/80 backdrop-blur px-3 py-1.5 rounded-xl border border-slate-700 text-xs text-brand-400 font-semibold">
        Click to customize Footer
      </div>
    </footer>
  );
}
