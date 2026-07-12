import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, ArrowRight, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function HeroBanner({
  heroType = 'carousel',
  images = [],
  cause = 'environment',
  title = '',
  tagline = '',
  mission = '',
  overlayOpacity = 0.55,
  isMobile = false,
  isTablet = false,
  videoUrl = '',
  onDonateClick,
  onVolunteerClick,
  fontClass,
  onEditSection
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // Autoplay carousel
  useEffect(() => {
    if (!isPlaying || images.length < 2) return;
    const t = setInterval(() => setCurrentIndex(i => (i + 1) % images.length), 5500);
    return () => clearInterval(t);
  }, [isPlaying, images.length]);

  const prev = () => setCurrentIndex(i => i === 0 ? images.length - 1 : i - 1);
  const next = () => setCurrentIndex(i => (i + 1) % images.length);

  const displayImage = images.length > 0 ? images[currentIndex] : null;

  return (
    <div
      className="relative w-full group cursor-pointer overflow-hidden"
      style={{ height: isMobile ? 540 : isTablet ? 620 : 720 }}
      onClick={() => onEditSection?.('hero')}
    >
      {/* ── Background ───────────────────────────────────── */}
      <div className="absolute inset-0 z-0">
        {heroType === 'video' && videoUrl ? (
          <div className="absolute inset-0 w-full h-full">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
              src={videoUrl}
            />
          </div>
        ) : displayImage ? (
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={currentIndex}
              src={displayImage}
              alt="Hero"
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.3, ease: [0.4, 0, 0.2, 1] }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>
        ) : (
          /* Fallback gradient when no image */
          <div
            className="absolute inset-0 w-full h-full"
            style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)' }}
          />
        )}
      </div>

      {/* ── Overlay layers ───────────────────────────────── */}
      <div
        className="absolute inset-0 z-10"
        style={{ background: `rgba(2,6,23,${overlayOpacity})` }}
      />
      <div
        className="absolute inset-0 z-10"
        style={{ background: 'linear-gradient(to bottom, rgba(2,6,23,0.2) 0%, transparent 40%, rgba(2,6,23,0.85) 100%)' }}
      />
      <div
        className="absolute inset-0 z-10"
        style={{ background: 'linear-gradient(to right, rgba(2,6,23,0.7) 0%, rgba(2,6,23,0.3) 55%, transparent 100%)' }}
      />

      {/* ── Content ──────────────────────────────────────── */}
      <div className="absolute inset-0 z-20 flex items-center">
        <div className="w-full max-w-7xl mx-auto" style={{ paddingLeft: isMobile ? 20 : 40, paddingRight: isMobile ? 20 : 40 }}>
          <div className="max-w-2xl" style={{ gap: isMobile ? 12 : 24, display: 'flex', flexDirection: 'column' }}>

            {/* Cause pill */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest"
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: '#fff',
                  backdropFilter: 'blur(8px)',
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: 'var(--brand-400)', boxShadow: '0 0 6px var(--brand-400)' }}
                />
                Join Our Global Mission
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="text-white font-extrabold leading-tight"
              style={{
                fontSize: isMobile ? 32 : isTablet ? 48 : 64,
                letterSpacing: -1.0,
                textShadow: '0 4px 40px rgba(0,0,0,0.6)',
                fontFamily: fontClass === 'serif' ? "'Playfair Display', serif" : "'Outfit', sans-serif",
              }}
            >
              {title}
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="font-light leading-relaxed"
              style={{ color: '#e2e8f0', maxWidth: 560, fontSize: isMobile ? 15 : 18 }}
            >
              {tagline}
            </motion.p>

            {/* Mission quote */}
            {!isMobile && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65 }}
                style={{
                  borderLeft: '4px solid var(--brand-500)',
                  paddingLeft: 18,
                  paddingRight: 18,
                  paddingTop: 10,
                  paddingBottom: 10,
                  background: 'rgba(255,255,255,0.06)',
                  backdropFilter: 'blur(8px)',
                  borderRadius: '0 12px 12px 0',
                  maxWidth: 520,
                }}
              >
                <p className="text-xs leading-relaxed italic" style={{ color: '#cbd5e1' }}>
                  "{mission}"
                </p>
              </motion.div>
            )}

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-3 pt-2"
            >
              <button
                onClick={e => { e.stopPropagation(); onDonateClick?.(); }}
                className="flex items-center gap-2 font-bold text-white rounded-xl transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  background: 'linear-gradient(135deg, var(--brand-500), var(--brand-600))',
                  padding: isMobile ? '10px 18px' : '12px 24px',
                  fontSize: isMobile ? 13 : 14,
                  boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                <Heart className="w-4 h-4" fill="rgba(255,255,255,0.5)" />
                Donate Now
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={e => { e.stopPropagation(); onVolunteerClick?.(); }}
                className="font-semibold text-white rounded-xl transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  padding: isMobile ? '10px 18px' : '12px 24px',
                  fontSize: isMobile ? 13 : 14,
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  backdropFilter: 'blur(8px)',
                  cursor: 'pointer',
                }}
              >
                Volunteer
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── Carousel Controls ─────────────────────────────── */}
      {images.length > 1 && (
        <>
          {/* Prev / Next arrows */}
          <button
            onClick={e => { e.stopPropagation(); prev(); }}
            className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 items-center justify-center rounded-2xl text-white transition-all"
            style={{ background: 'rgba(0,0,0,0.35)', border: '1px solid rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', cursor: 'pointer' }}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={e => { e.stopPropagation(); next(); }}
            className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 items-center justify-center rounded-2xl text-white transition-all"
            style={{ background: 'rgba(0,0,0,0.35)', border: '1px solid rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', cursor: 'pointer' }}
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Slide indicator bar */}
          <div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3"
            style={{
              background: 'rgba(0,0,0,0.3)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 99,
              padding: '8px 18px',
            }}
          >
            <button
              onClick={e => { e.stopPropagation(); setIsPlaying(p => !p); }}
              className="text-white transition-colors"
              style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex' }}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5 opacity-60" /> : <Play className="w-3.5 h-3.5 opacity-60" />}
            </button>
            <div className="flex gap-2">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={e => { e.stopPropagation(); setCurrentIndex(idx); }}
                  className="rounded-full transition-all duration-400"
                  style={{
                    height: 6,
                    width: idx === currentIndex ? 28 : 8,
                    background: idx === currentIndex ? 'var(--brand-400)' : 'rgba(255,255,255,0.25)',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                />
              ))}
            </div>
          </div>
        </>
      )}

      {/* ── Edit hint ─────────────────────────────────────── */}
      <div
        className="absolute top-4 left-4 z-30 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl text-xs font-semibold px-3 py-1.5"
        style={{
          background: 'rgba(15,23,42,0.85)',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(255,255,255,0.12)',
          color: 'var(--brand-400)',
        }}
      >
        Click to customize Hero Banner
      </div>
    </div>
  );
}
