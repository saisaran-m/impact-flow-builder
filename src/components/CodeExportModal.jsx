import React, { useState } from 'react';
import { X, Code, Copy, Check, FileCode, CheckCheck, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CodeExportModal({
  isOpen,
  onClose,
  config = {}
}) {
  const [activeTab, setActiveTab] = useState('html');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const { theme = 'forest', fontStyle = 'sans', isSticky = true, visibleSections = [], cause = 'environment' } = config;

  const handleCopy = (codeText) => {
    navigator.clipboard.writeText(codeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Generate HTML template snippet based on current config
  const htmlSnippet = `<!-- 
  Crowdera Website Builder - Customized Template Output
  Cause: ${cause.toUpperCase()} | Theme: ${theme.toUpperCase()} | Typography: ${fontStyle.toUpperCase()}
-->
<!DOCTYPE html>
<html lang="en" class="${theme === 'forest' ? '' : 'theme-' + theme}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>RNPO Website Template</title>
  <!-- Tailwind CSS Play CDN (For rapid prototyping - replace with compiled build) -->
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@400;600;800&family=Playfair+Display:ital,wght@0,600;1,400&display=swap" rel="stylesheet">
  
  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            sans: ['Inter', 'sans-serif'],
            display: ['Outfit', 'sans-serif'],
            serif: ['Playfair Display', 'serif'],
          },
          colors: {
            brand: {
              50: 'var(--brand-50, #f0fdf4)',
              100: 'var(--brand-100, #dcfce7)',
              500: 'var(--brand-500, #22c55e)',
              600: 'var(--brand-600, #16a34a)',
              700: 'var(--brand-700, #15803d)',
            },
            accent: {
              500: 'var(--accent-500, #d97706)',
              600: 'var(--accent-600, #b45309)',
            }
          }
        }
      }
    }
  </script>
  <style>
    /* Add Custom HSL themes stylesheet mapping here */
    :root {
      /* Earth/Forest themes defaults */
      --brand-50: 142 76% 97%;
      --brand-500: 142 71% 45%;
      --accent-500: 35 92% 47%;
    }
    .theme-ocean {
      --brand-50: 187 100% 97%;
      --brand-500: 187 91% 38%;
      --accent-500: 14 83% 47%;
    }
  </style>
</head>
<body class="bg-white text-slate-800 antialiased font-sans ${fontStyle === 'serif' ? 'font-serif' : 'font-sans'}">

  <!-- Sticky Glassmorphic Header -->
  <header class="${isSticky ? 'sticky top-0 z-50' : 'relative'} bg-white/95 backdrop-blur border-b border-slate-100 px-8 py-4 flex justify-between items-center">
    <div className="flex items-center space-x-2 font-bold text-lg">
      <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-white font-bold">♥</div>
      <span>Non-Profit Org</span>
    </div>
    <nav class="hidden md:flex space-x-6 text-sm font-medium">
      <a href="#about" class="text-slate-600 hover:text-emerald-600">About Us</a>
      <a href="#programs" class="text-slate-600 hover:text-emerald-600">Programs</a>
      <a href="#stats" class="text-slate-600 hover:text-emerald-600">Our Impact</a>
      <a href="#testimonials" class="text-slate-600 hover:text-emerald-600">Stories</a>
    </nav>
    <div class="flex space-x-3">
      <button class="px-4 py-2 border rounded-xl text-sm font-semibold">Volunteer</button>
      <button class="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow">Donate</button>
    </div>
  </header>

  <!-- Hero Section -->
  <section id="hero" class="relative bg-slate-900 h-[600px] flex items-center px-8 md:px-20 text-white">
    <div class="absolute inset-0 opacity-40 bg-cover bg-center" style="background-image: url('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1600&q=80')"></div>
    <div class="relative z-10 max-w-2xl text-left space-y-6">
      <div class="inline-block bg-emerald-500/20 text-emerald-400 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">Join The Fight</div>
      <h1 class="text-5xl font-extrabold tracking-tight">Protecting biodiversity for future generations</h1>
      <p class="text-lg text-slate-350 font-light">Grassroots environmental policy advocacy, marine reef seeding, and forest corridor preservation.</p>
      <div class="flex space-x-4">
        <button class="bg-amber-500 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-amber-500/25">Donate Now</button>
        <button class="bg-white/10 text-white border border-white/10 px-6 py-3 rounded-xl font-semibold backdrop-blur">Volunteer</button>
      </div>
    </div>
  </section>

  <!-- More customizable components continue below... -->

</body>
</html>`;

  const configSnippet = `// tailwind.config.js - Custom Crowdera Theme Setup
module.exports = {
  content: ["./src/**/*.{html,js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: 'var(--brand-50)',
          100: 'var(--brand-100)',
          200: 'var(--brand-200)',
          300: 'var(--brand-300)',
          400: 'var(--brand-400)',
          500: 'var(--brand-500)',
          600: 'var(--brand-600)',
          700: 'var(--brand-700)',
          800: 'var(--brand-800)',
          900: 'var(--brand-900)',
        },
        accent: {
          50: 'var(--accent-50)',
          500: 'var(--accent-500)',
          600: 'var(--accent-600)',
          700: 'var(--accent-700)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      }
    }
  },
  plugins: [],
}`;

  const reactSnippet = `// React Integration Guide - Crowdera RNPO Templates
import React from 'react';
import NavigationHeader from './components/NavigationHeader';
import HeroBanner from './components/HeroBanner';
import AboutOrganization from './components/AboutOrganization';

export default function TemplateApp() {
  const currentTheme = "${theme}"; // theme class: theme-${theme}
  const fontStyle = "${fontStyle}"; // sans, serif, clean

  return (
    <div className={\`theme-\${currentTheme} font-\${fontStyle} min-h-screen bg-white dark:bg-slate-950\`}>
      
      {/* 1. Header */}
      <NavigationHeader 
        title="EcoShield Alliance" 
        isSticky={${isSticky}} 
        onDonateClick={() => console.log('Donate')}
      />

      {/* 2. Hero Banner */}
      <HeroBanner 
        title="Preserving Biodiversity"
        tagline="Grassroots environmental conservation campaigns"
        heroType="carousel"
        overlayOpacity={0.6}
      />
      
      {/* 3. About Section */}
      <AboutOrganization 
        title="Our Fight for the Planet"
        text="Empowering volunteers to preserve critical ecosystems..."
      />

    </div>
  );
}`;

  const getCodeText = () => {
    if (activeTab === 'html') return htmlSnippet;
    if (activeTab === 'config') return configSnippet;
    return reactSnippet;
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between h-[80vh] text-left"
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-950/60">
          <div className="flex items-center space-x-2.5">
            <Code className="w-5 h-5 text-brand-500" />
            <span className="font-bold text-white text-base">Export Template Package</span>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-6 pt-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
          <div className="flex space-x-6 text-sm">
            <button
              onClick={() => setActiveTab('html')}
              className={`pb-3 font-semibold transition-all relative ${
                activeTab === 'html' ? 'text-brand-400' : 'text-slate-400 hover:text-white'
              }`}
            >
              <span className="flex items-center space-x-1.5">
                <FileCode className="w-4 h-4" />
                <span>HTML & Tailwind</span>
              </span>
              {activeTab === 'html' && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-500" />}
            </button>

            <button
              onClick={() => setActiveTab('config')}
              className={`pb-3 font-semibold transition-all relative ${
                activeTab === 'config' ? 'text-brand-400' : 'text-slate-400 hover:text-white'
              }`}
            >
              <span className="flex items-center space-x-1.5">
                <Settings className="w-4 h-4" />
                <span>Tailwind Config</span>
              </span>
              {activeTab === 'config' && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-500" />}
            </button>

            <button
              onClick={() => setActiveTab('react')}
              className={`pb-3 font-semibold transition-all relative ${
                activeTab === 'react' ? 'text-brand-400' : 'text-slate-400 hover:text-white'
              }`}
            >
              <span className="flex items-center space-x-1.5">
                <Code className="w-4 h-4" />
                <span>React Integration</span>
              </span>
              {activeTab === 'react' && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-500" />}
            </button>
          </div>

          {/* Copy Button */}
          <button
            onClick={() => handleCopy(getCodeText())}
            className="flex items-center space-x-1.5 bg-brand-500 hover:bg-brand-600 text-white font-semibold text-xs px-3.5 py-1.5 rounded-lg shadow transition-colors"
          >
            {copied ? (
              <>
                <CheckCheck className="w-3.5 h-3.5" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Code</span>
              </>
            )}
          </button>
        </div>

        {/* Code Content Editor Area */}
        <div className="flex-grow p-6 bg-slate-950 overflow-y-auto font-mono text-xs text-slate-350 leading-relaxed scrollbar-thin">
          <pre className="whitespace-pre-wrap">{getCodeText()}</pre>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-800 flex justify-between items-center bg-slate-900/60 text-xs text-slate-500">
          <span>This package integrates directly into Crowdera's template compiler engine.</span>
          <button
            onClick={onClose}
            className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-4 py-2 rounded-xl transition-all"
          >
            Done
          </button>
        </div>

      </motion.div>
    </div>
  );
}
