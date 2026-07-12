import React, { useState, useEffect } from 'react';
import { 
  Laptop, Tablet as TabletIcon, Smartphone, Sparkles, Code, Download, 
  Settings, Layers, Palette, AlignLeft, RefreshCw, Eye, EyeOff, Check, Heart, Play, ArrowLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Landing Page & Extras
import LandingPage from './components/LandingPage';
import ImpactSlider from './components/ImpactSlider';

// Imports of custom template components
import NavigationHeader from './components/NavigationHeader';
import HeroBanner from './components/HeroBanner';
import AboutOrganization from './components/AboutOrganization';
import ImpactStatistics from './components/ImpactStatistics';
import Programs from './components/Programs';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import LatestNews from './components/LatestNews';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';

// Modals
import DonationModal from './components/DonationModal';
import VolunteerModal from './components/VolunteerModal';
import CodeExportModal from './components/CodeExportModal';

// Mock contents
import { causeData } from './data/mockContent';

export default function App() {
  // --- LANDING / BUILDER GATE ---
  const [showLanding, setShowLanding] = useState(true);

  // --- BUILDER STATE ---
  const [selectedCause, setSelectedCause] = useState('environment'); // 'environment' | 'humanitarian' | 'education' | 'animal'
  const [theme, setTheme] = useState('forest'); // 'forest' | 'ocean' | 'sunshine' | 'royal' | 'rose'
  const [fontStyle, setFontStyle] = useState('sans'); // 'sans' | 'serif' | 'clean'
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [viewportSize, setViewportSize] = useState('desktop'); // 'desktop' | 'tablet' | 'mobile'
  const [isStickyHeader, setIsStickyHeader] = useState(true);
  const [heroType, setHeroType] = useState('carousel'); // 'image' | 'video' | 'carousel'
  const [galleryLayout, setGalleryLayout] = useState('masonry'); // 'grid' | 'masonry'
  
  // Section Visibility State
  const [visibleSections, setVisibleSections] = useState({
    nav: true,
    hero: true,
    about: true,
    stats: true,
    programs: true,
    testimonials: true,
    gallery: true,
    news: true,
    cta: true,
    footer: true
  });

  // Modal Control States
  const [donateOpen, setDonateOpen] = useState(false);
  const [volunteerOpen, setVolunteerOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);

  // Active Section for edit panel
  const [activeSection, setActiveSection] = useState('hero');
  
  // Custom Dynamic Content (copied from mockData and editable)
  const [customContent, setCustomContent] = useState({});
  const [aiGenerating, setAiGenerating] = useState(false);

  // Synchronize dynamic editable content when selectedCause changes
  useEffect(() => {
    setCustomContent(JSON.parse(JSON.stringify(causeData[selectedCause])));
    
    // Automatically switch theme to match the cause for a cohesive design system
    const causeThemes = {
      environment: 'forest',
      humanitarian: 'sunshine',
      education: 'royal',
      animal: 'rose'
    };
    if (causeThemes[selectedCause]) {
      setTheme(causeThemes[selectedCause]);
    }
  }, [selectedCause]);

  // Handle live content editing
  const handleContentChange = (field, value) => {
    setCustomContent(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Simulate AI copywriting writer
  const triggerAiCopywrite = () => {
    setAiGenerating(true);
    setTimeout(() => {
      setAiGenerating(false);
      
      const aiCopyMap = {
        environment: {
          title: "BioShield EcoShield Initiative",
          tagline: "Pioneering Strategic Ecosystem Restorations & Climate Action",
          mission: "Mobilizing local communities to implement scientific reforestation, marine coral sanctuaries, and active green energy micro-grids."
        },
        humanitarian: {
          title: "HopePath Global Crisis Network",
          tagline: "Empowering Displaced Families to Reconstruct Their Future",
          mission: "Delivering solar water purifiers, rapid medical triage shelters, and female business micro-loans within crisis areas."
        },
        education: {
          title: "EduLift S.T.E.M. Foundations",
          tagline: "Democratizing Digital Coding Skills & Academic Scholarships Globally",
          mission: "Building solar computer libraries, preparing local educators, and funding Girl-Child school stipends to break cycles of poverty."
        },
        animal: {
          title: "WildPaws Emergency Wildlife Rescues",
          tagline: "Providing Lifesaving Trauma Surgery & Habitat Defenses",
          mission: "Rehabilitating injured wildlife, deploying K-9 poaching trackers, and constructing canopy bridges across logways."
        },
        medical: {
          title: "MedLink Universal Healthcare Alliance",
          tagline: "Bridging Health Equity Gaps & Advancing Clinical Science",
          mission: "Equipping community health clinics, operating mobile diagnostic labs, and funding oncology research to reach underserved communities."
        },
        water: {
          title: "PureFlow Global Water Network",
          tagline: "Delivering Clean Water & Sustainable Sanitation Infrastructure",
          mission: "Engineering wind-powered deep water wells, establishing community filtration systems, and teaching hygiene to prevent waterborne disease."
        },
        rescue: {
          title: "Guardian Disaster Search & Rescue Force",
          tagline: "Deploying Elite Canine & Marine Rescuers to Disasters",
          mission: "Mobilizing swiftboat rescue teams, training concrete-search scent hounds, and mapping zones with drones to extract survivors."
        },
        elderly: {
          title: "SilverLining Senior Care Alliance",
          tagline: "Restoring Dignity & Social Connection to Seniors",
          mission: "Delivering hot nutritious meals, funding orthopedic walkers, and pairing youth volunteers with isolated seniors."
        },
        heritage: {
          title: "PreserveCulture Heritage Trust",
          tagline: "Preserving Endangered Languages & Historic Monuments",
          mission: "Archiving native dialects, recording oral histories, and restoring centuries-old architectural masonry sites."
        },
        hunger: {
          title: "AgriFood Zero Hunger Cooperative",
          tagline: "Cultivating Sustainable Farms to Secure Local Nutrition",
          mission: "Installing solar drip irrigation lines, training urban hydroponic cooperatives, and building community seed vaults."
        }
      };

      const copy = aiCopyMap[selectedCause] || aiCopyMap.environment;
      setCustomContent(prev => ({
        ...prev,
        title: copy.title,
        tagline: copy.tagline,
        mission: copy.mission
      }));
    }, 1200);
  };

  // Section details mapper
  const sectionsList = [
    { id: 'nav', label: 'Navigation Header' },
    { id: 'hero', label: 'Hero Banner' },
    { id: 'about', label: 'About Organization' },
    { id: 'stats', label: 'Impact Statistics' },
    { id: 'programs', label: 'Featured Programs' },
    { id: 'testimonials', label: 'Testimonials Slider' },
    { id: 'gallery', label: 'Image Gallery' },
    { id: 'news', label: 'News & Press Updates' },
    { id: 'cta', label: 'Call to Action (CTA)' },
    { id: 'footer', label: 'Footer Links' }
  ];

  // Theme Class mapper
  const themeClass = theme === 'forest' ? '' : `theme-${theme}`;

  // Font Class mapper
  const fontClass = fontStyle === 'serif' ? 'font-serif' : fontStyle === 'clean' ? 'font-sans' : 'font-display';

  // ── Gate: Show Landing Page first (ALWAYS shows before builder) ──
  if (showLanding) {
    return (
      <LandingPage 
        onEnterBuilder={(causeId) => {
          if (causeId && typeof causeId === 'string') {
            setSelectedCause(causeId);
          }
          setShowLanding(false);
        }} 
      />
    );
  }

  // Loading guard (only shown briefly if cause data not ready)
  if (!customContent.title) return (
    <div style={{ height: '100vh', background: '#020617', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Outfit, sans-serif' }}>
      Loading templates...
    </div>
  );


  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden font-sans">
      
      {/* 1. LEFT SIDEBAR - Builder Controls */}
      <aside className="w-[380px] bg-slate-900 border-r border-slate-800 flex flex-col justify-between flex-shrink-0 z-20 shadow-2xl">
        
        {/* Sidebar Header */}
        <div className="p-6 border-b border-slate-800 bg-slate-950/40">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <button
                onClick={() => setShowLanding(true)}
                className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-500 to-accent-500 flex items-center justify-center text-white font-extrabold shadow hover:opacity-80 transition-opacity"
                title="Back to Home"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <h2 className="font-extrabold text-sm tracking-tight text-white leading-tight">Crowdera Builder</h2>
                <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Hackathon 2026 Entry</span>
              </div>
            </div>
            
            {/* AI Generator Button */}
            <button 
              onClick={triggerAiCopywrite}
              disabled={aiGenerating}
              className="flex items-center space-x-1 bg-accent-500/10 hover:bg-accent-500/20 text-accent-400 border border-accent-500/30 text-[10px] font-bold px-2.5 py-1.5 rounded-lg transition-all"
            >
              <Sparkles className={`w-3.5 h-3.5 ${aiGenerating ? 'animate-spin' : ''}`} />
              <span>{aiGenerating ? 'Writing...' : 'AI copywriter'}</span>
            </button>
          </div>
        </div>

        {/* Scrollable Control Panels */}
        <div className="flex-grow overflow-y-auto p-6 space-y-8 scrollbar-thin text-xs">
          
          {/* Cause Selector (Dynamic Content) */}
          <div className="space-y-3.5">
            <h3 className="text-slate-400 font-bold uppercase tracking-widest text-[10px] flex items-center space-x-1.5">
              <Layers className="w-3.5 h-3.5 text-brand-500" />
              <span>Select Cause / Sector</span>
            </h3>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { id: 'environment', label: 'Ecosystems' },
                { id: 'humanitarian', label: 'Crisis Relief' },
                { id: 'education', label: 'Education' },
                { id: 'animal', label: 'Wild Animal' },
                { id: 'medical', label: 'Med Research' },
                { id: 'water', label: 'Clean Water' },
                { id: 'rescue', label: 'Crisis Rescue' },
                { id: 'elderly', label: 'Seniors Care' },
                { id: 'heritage', label: 'Art Heritage' },
                { id: 'hunger', label: 'Zero Hunger' }
              ].map(c => (
                <button
                  key={c.id}
                  onClick={() => setSelectedCause(c.id)}
                  className={`py-2 px-3 rounded-xl font-semibold border transition-all text-center ${
                    selectedCause === c.id 
                      ? 'bg-brand-500/10 border-brand-500 text-brand-400 font-bold'
                      : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* Theme & Styling Selector */}
          <div className="space-y-4">
            <h3 className="text-slate-400 font-bold uppercase tracking-widest text-[10px] flex items-center space-x-1.5">
              <Palette className="w-3.5 h-3.5 text-brand-500" />
              <span>Design System Theme</span>
            </h3>
            
            {/* Color Circles */}
            <div className="flex items-center space-x-3.5 bg-slate-950/40 p-3 rounded-xl border border-slate-800/80 justify-around">
              {[
                { id: 'forest', name: 'Emerald', bg: 'bg-emerald-500' },
                { id: 'ocean', name: 'Teal', bg: 'bg-teal-500' },
                { id: 'sunshine', name: 'Orange', bg: 'bg-orange-500' },
                { id: 'royal', name: 'Purple', bg: 'bg-indigo-500' },
                { id: 'rose', name: 'Rose', bg: 'bg-rose-500' }
              ].map(t => (
                <button
                  key={t.id}
                  onClick={() => setTheme(t.id)}
                  title={t.name}
                  className={`w-7 h-7 rounded-full ${t.bg} relative flex items-center justify-center transition-transform hover:scale-110 shadow-md ${
                    theme === t.id ? 'ring-2 ring-white scale-105' : ''
                  }`}
                >
                  {theme === t.id && <Check className="w-3.5 h-3.5 text-white" />}
                </button>
              ))}
            </div>

            {/* Typography Selection */}
            <div className="space-y-2">
              <span className="text-[10px] text-slate-500 font-semibold block">Typography Style</span>
              <div className="flex bg-slate-950/40 p-1 rounded-xl border border-slate-800">
                <button
                  onClick={() => setFontStyle('sans')}
                  className={`flex-grow py-1.5 rounded-lg font-medium transition-all ${
                    fontStyle === 'sans' ? 'bg-slate-800 text-white font-bold' : 'text-slate-400'
                  }`}
                >
                  Outfit / Sans
                </button>
                <button
                  onClick={() => setFontStyle('serif')}
                  className={`flex-grow py-1.5 rounded-lg font-medium transition-all ${
                    fontStyle === 'serif' ? 'bg-slate-800 text-white font-bold font-serif' : 'text-slate-400'
                  }`}
                >
                  Playfair / Serif
                </button>
                <button
                  onClick={() => setFontStyle('clean')}
                  className={`flex-grow py-1.5 rounded-lg font-medium transition-all ${
                    fontStyle === 'clean' ? 'bg-slate-800 text-white font-bold' : 'text-slate-400'
                  }`}
                >
                  Inter / Clean
                </button>
              </div>
            </div>

            {/* Dark/Light mode toggle */}
            <div className="flex items-center justify-between bg-slate-950/40 p-3 rounded-xl border border-slate-800">
              <span className="font-semibold text-slate-350">Toggle Light/Dark Theme</span>
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`w-11 h-6 rounded-full p-1 transition-colors duration-300 outline-none ${
                  isDarkMode ? 'bg-brand-500' : 'bg-slate-800'
                }`}
              >
                <div className={`w-4 h-4 bg-white rounded-full shadow-md transition-transform duration-300 ${
                  isDarkMode ? 'translate-x-5' : 'translate-x-0'
                }`} />
              </button>
            </div>
          </div>

          {/* Section Visibility Toggles */}
          <div className="space-y-3.5">
            <h3 className="text-slate-400 font-bold uppercase tracking-widest text-[10px] flex items-center space-x-1.5">
              <Layers className="w-3.5 h-3.5 text-brand-500" />
              <span>Configure Page Sections</span>
            </h3>
            <div className="bg-slate-950/40 border border-slate-800/80 rounded-2xl p-4 divide-y divide-slate-850">
              {sectionsList.map(s => {
                const isVisible = visibleSections[s.id];
                return (
                  <div key={s.id} className="flex items-center justify-between py-2.5 first:pt-0 last:pb-0">
                    <span className="font-medium text-slate-350">{s.label}</span>
                    <button
                      onClick={() => setVisibleSections(prev => ({ ...prev, [s.id]: !isVisible }))}
                      className={`p-1.5 rounded-lg border transition-all ${
                        isVisible 
                          ? 'border-brand-500/30 text-brand-400 bg-brand-500/5' 
                          : 'border-slate-850 text-slate-600'
                      }`}
                    >
                      {isVisible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Dynamic Interactive Content Editor */}
          <div className="space-y-4">
            <h3 className="text-slate-400 font-bold uppercase tracking-widest text-[10px] flex items-center space-x-1.5">
              <AlignLeft className="w-3.5 h-3.5 text-brand-500" />
              <span>Live Content Editor</span>
            </h3>
            
            {/* Context Selector */}
            <div className="flex bg-slate-950/40 p-1 rounded-xl border border-slate-800 mb-2">
              {['hero', 'about'].map(sec => (
                <button
                  key={sec}
                  onClick={() => setActiveSection(sec)}
                  className={`flex-grow py-1 rounded-lg font-bold capitalize transition-all ${
                    activeSection === sec ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-500'
                  }`}
                >
                  {sec}
                </button>
              ))}
            </div>

            {/* Editing Inputs based on active section */}
            <div className="bg-slate-950/40 border border-slate-800 rounded-2xl p-4 space-y-3">
              {activeSection === 'hero' ? (
                <>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Hero Headline</label>
                    <input
                      type="text"
                      value={customContent.title}
                      onChange={(e) => handleContentChange('title', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-850 rounded-lg p-2 text-xs text-white outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Hero Subtitle</label>
                    <input
                      type="text"
                      value={customContent.tagline}
                      onChange={(e) => handleContentChange('tagline', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-850 rounded-lg p-2 text-xs text-white outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Mission Statement</label>
                    <textarea
                      rows="3"
                      value={customContent.mission}
                      onChange={(e) => handleContentChange('mission', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-850 rounded-lg p-2 text-xs text-white outline-none resize-none"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">About Header</label>
                    <input
                      type="text"
                      value={customContent.aboutTitle}
                      onChange={(e) => handleContentChange('aboutTitle', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-850 rounded-lg p-2 text-xs text-white outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">About Description</label>
                    <textarea
                      rows="4"
                      value={customContent.aboutText}
                      onChange={(e) => handleContentChange('aboutText', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-850 rounded-lg p-2 text-xs text-white outline-none resize-none"
                    />
                  </div>
                </>
              )}
            </div>
          </div>

        </div>

        {/* Sidebar Footer Actions */}
        <div className="p-6 border-t border-slate-800 bg-slate-950/40 flex flex-col space-y-3.5">
          <button 
            onClick={() => setExportOpen(true)}
            className="w-full btn-brand py-3.5 flex items-center justify-center space-x-2 font-bold text-sm"
          >
            <Code className="w-5 h-5" />
            <span>Export Template Code</span>
          </button>
          
          <div className="flex space-x-3">
            <button 
              onClick={() => setDonateOpen(true)}
              className="flex-grow btn-accent py-2.5 flex items-center justify-center space-x-1 text-xs"
            >
              <Heart className="w-4 h-4 fill-current" />
              <span>Donate Widget</span>
            </button>
            <button 
              onClick={() => setVolunteerOpen(true)}
              className="flex-grow px-3 py-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white font-semibold hover:bg-slate-700 transition-colors text-xs"
            >
              <span>Volunteer Form</span>
            </button>
          </div>
        </div>

      </aside>

      {/* 2. CENTER STAGE - Viewport & Frame Canvas */}
      <main className="flex-grow bg-slate-950 flex flex-col items-center p-6 relative overflow-hidden">
        
        {/* Canvas Toolbar Header */}
        <div className="w-full max-w-7xl flex items-center justify-between mb-4 flex-shrink-0">
          
          {/* Responsive Selectors */}
          <div className="flex items-center space-x-1 bg-slate-900 border border-slate-800 p-1.5 rounded-2xl shadow">
            {[
              { id: 'desktop', icon: Laptop, label: 'Desktop View' },
              { id: 'tablet', icon: TabletIcon, label: 'Tablet View' },
              { id: 'mobile', icon: Smartphone, label: 'Mobile View' }
            ].map(size => {
              const Icon = size.icon;
              return (
                <button
                  key={size.id}
                  onClick={() => setViewportSize(size.id)}
                  title={size.label}
                  className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
                    viewportSize === size.id 
                      ? 'bg-brand-500 text-white shadow' 
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4.5 h-4.5" />
                </button>
              );
            })}
          </div>

          {/* Quick Settings Badges */}
          <div className="flex items-center space-x-3">
            <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Active Palette:</span>
            <div className="flex items-center space-x-1.5 bg-slate-900/50 border border-slate-800/60 px-3 py-1.5 rounded-full text-xs font-semibold">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-500" />
              <span className="capitalize">{theme} Theme</span>
            </div>
            <div className="flex items-center space-x-1.5 bg-slate-900/50 border border-slate-800/60 px-3 py-1.5 rounded-full text-xs font-semibold">
              <span className="text-brand-400 uppercase tracking-widest text-[9px] font-extrabold">{fontStyle}</span>
            </div>
          </div>

        </div>

        {/* Viewport Frame Box Container */}
        <div className="flex-grow w-full max-w-7xl flex items-center justify-center overflow-hidden pb-4">
          <div 
            className={`h-full transition-all duration-500 bg-slate-950 flex flex-col ${
              viewportSize === 'desktop' ? 'w-full' : viewportSize === 'tablet' ? 'w-[768px]' : 'w-[375px]'
            }`}
          >
            {/* Simulated Browser Frame (macOS style) */}
            <div className="w-full h-11 bg-slate-900 border-b border-slate-855 rounded-t-2xl flex-shrink-0 flex items-center justify-between px-6 select-none shadow">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/90" />
                <span className="w-3 h-3 rounded-full bg-amber-500/90" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/90" />
              </div>
              <div className="bg-slate-950 text-slate-400 text-[10px] font-medium px-8 py-1 rounded-lg border border-slate-800 w-96 text-center select-all truncate">
                https://demo.crowdera.org/rnpo-templates/previewer
              </div>
              <div className="w-12 h-2" />
            </div>

            {/* Scrollable Frame Document Content */}
            <div className={`flex-grow overflow-y-auto overflow-x-hidden bg-white select-none border-x border-b border-slate-855 rounded-b-2xl scrollbar-thin ${
              isDarkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-white text-slate-800'
            }`}>
              
              {/* Dynamic CSS wrapper defining the design variables */}
              <div className={`w-full ${themeClass} ${fontClass}`}>
                
                {/* 1. Header Navigation */}
                {visibleSections.nav && (
                  <NavigationHeader
                    title={customContent.title}
                    isSticky={isStickyHeader}
                    fontClass={fontStyle}
                    isMobile={viewportSize === 'mobile'}
                    isTablet={viewportSize === 'tablet'}
                    onDonateClick={() => setDonateOpen(true)}
                    onVolunteerClick={() => setVolunteerOpen(true)}
                    onEditSection={setActiveSection}
                  />
                )}

                {/* 2. Hero Banner */}
                {visibleSections.hero && (
                  <HeroBanner
                    heroType={heroType}
                    cause={selectedCause}
                    images={customContent.heroImages}
                    videoUrl={customContent.videoPlaceholder}
                    title={customContent.title}
                    tagline={customContent.tagline}
                    mission={customContent.mission}
                    fontClass={fontStyle}
                    isMobile={viewportSize === 'mobile'}
                    isTablet={viewportSize === 'tablet'}
                    onDonateClick={() => setDonateOpen(true)}
                    onVolunteerClick={() => setVolunteerOpen(true)}
                    onEditSection={setActiveSection}
                  />
                )}

                {/* 3. About Section */}
                {visibleSections.about && (
                  <AboutOrganization
                    title={customContent.aboutTitle}
                    text={customContent.aboutText}
                    image={customContent.aboutImage}
                    fontClass={fontStyle}
                    isMobile={viewportSize === 'mobile'}
                    isTablet={viewportSize === 'tablet'}
                    onEditSection={setActiveSection}
                  />
                )}

                {/* 4. Statistics */}
                {visibleSections.stats && (
                  <ImpactStatistics
                    stats={customContent.stats}
                    fontClass={fontStyle}
                    isMobile={viewportSize === 'mobile'}
                    isTablet={viewportSize === 'tablet'}
                    onEditSection={setActiveSection}
                  />
                )}

                {/* 4b. Impact Slider */}
                {visibleSections.stats && (
                  <ImpactSlider
                    cause={selectedCause}
                    isMobile={viewportSize === 'mobile'}
                    isTablet={viewportSize === 'tablet'}
                    onDonateClick={() => setDonateOpen(true)}
                  />
                )}

                {/* 5. Featured Programs */}
                {visibleSections.programs && (
                  <Programs
                    programs={customContent.programs}
                    fontClass={fontStyle}
                    isMobile={viewportSize === 'mobile'}
                    isTablet={viewportSize === 'tablet'}
                    onDonateClick={() => setDonateOpen(true)}
                    onEditSection={setActiveSection}
                  />
                )}

                {/* 6. Testimonials */}
                {visibleSections.testimonials && (
                  <Testimonials
                    testimonials={customContent.testimonials}
                    fontClass={fontStyle}
                    isMobile={viewportSize === 'mobile'}
                    isTablet={viewportSize === 'tablet'}
                    onEditSection={setActiveSection}
                  />
                )}

                {/* 7. Visual Gallery */}
                {visibleSections.gallery && (
                  <Gallery
                    items={customContent.gallery}
                    fontClass={fontStyle}
                    isMobile={viewportSize === 'mobile'}
                    isTablet={viewportSize === 'tablet'}
                    onEditSection={setActiveSection}
                  />
                )}

                {/* 8. Latest News & Press */}
                {visibleSections.news && (
                  <LatestNews
                    news={customContent.news}
                    fontClass={fontStyle}
                    isMobile={viewportSize === 'mobile'}
                    isTablet={viewportSize === 'tablet'}
                    onEditSection={setActiveSection}
                  />
                )}

                {/* 9. Call To Action (CTA) */}
                {visibleSections.cta && (
                  <CallToAction
                    fontClass={fontStyle}
                    isMobile={viewportSize === 'mobile'}
                    isTablet={viewportSize === 'tablet'}
                    onDonateClick={() => setDonateOpen(true)}
                    onVolunteerClick={() => setVolunteerOpen(true)}
                    onEditSection={setActiveSection}
                  />
                )}

                {/* 10. Footer Section */}
                {visibleSections.footer && (
                  <Footer
                    title={customContent.title}
                    fontClass={fontStyle}
                    isMobile={viewportSize === 'mobile'}
                    isTablet={viewportSize === 'tablet'}
                    onEditSection={setActiveSection}
                  />
                )}

              </div>

            </div>

          </div>
        </div>

      </main>

      {/* --- MOUNTED OVERLAY MODALS --- */}
      <AnimatePresence>
        
        {/* Donation Widget Modal */}
        {donateOpen && (
          <DonationModal
            isOpen={donateOpen}
            onClose={() => setDonateOpen(false)}
            cause={selectedCause}
            title={customContent.title}
          />
        )}

        {/* Volunteer Application Modal */}
        {volunteerOpen && (
          <VolunteerModal
            isOpen={volunteerOpen}
            onClose={() => setVolunteerOpen(false)}
            title={customContent.title}
          />
        )}

        {/* Export / Package Modal */}
        {exportOpen && (
          <CodeExportModal
            isOpen={exportOpen}
            onClose={() => setExportOpen(false)}
            config={{
              theme,
              fontStyle,
              isSticky: isStickyHeader,
              visibleSections: Object.keys(visibleSections).filter(k => visibleSections[k]),
              cause: selectedCause
            }}
          />
        )}

      </AnimatePresence>

    </div>
  );
}
