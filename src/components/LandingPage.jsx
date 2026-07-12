import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight, Sparkles, Layers, Palette, Layout, Code2,
  Heart, Globe2, Award, Zap, ChevronDown, Users, TrendingUp
} from 'lucide-react';

/* ── Hero background images (no video — 100% reliable) ── */
const HERO_SLIDES = [
  {
    img: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1920&q=85',
    label: 'Environmental Cause',
    color: 'from-emerald-500/20',
  },
  {
    img: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1920&q=85',
    label: 'Humanitarian Relief',
    color: 'from-amber-500/20',
  },
  {
    img: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1920&q=85',
    label: 'Education Access',
    color: 'from-blue-500/20',
  },
  {
    img: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=1920&q=85',
    label: 'Animal Welfare',
    color: 'from-rose-500/20',
  },
];

const FEATURES = [
  {
    icon: Layers, title: '10 Modular Sections',
    desc: 'Hero, stats, programs, gallery, news, testimonials and more — each fully editable.',
    grad: 'from-emerald-500 to-teal-500', glow: 'emerald',
  },
  {
    icon: Palette, title: '5 Live Themes',
    desc: 'Switch color palettes instantly. Forest, Ocean, Sunshine, Royal, Rose.',
    grad: 'from-purple-500 to-pink-500', glow: 'purple',
  },
  {
    icon: Layout, title: 'Multi-Viewport Preview',
    desc: 'See your site in desktop, tablet, and mobile — all inside the builder.',
    grad: 'from-blue-500 to-cyan-500', glow: 'blue',
  },
  {
    icon: Code2, title: 'One-Click Code Export',
    desc: 'Production-ready HTML, CSS, and React code ready to deploy anywhere.',
    grad: 'from-amber-500 to-orange-500', glow: 'amber',
  },
  {
    icon: Heart, title: 'Donation Widget',
    desc: 'Multi-step donor flow with live impact calculator. Maximize conversion.',
    grad: 'from-rose-500 to-red-500', glow: 'rose',
  },
  {
    icon: Zap, title: 'AI Copywriter',
    desc: 'Instantly rewrite all headlines to match your cause with one click.',
    grad: 'from-yellow-400 to-amber-500', glow: 'yellow',
  },
];

const CAUSES = [
  { id: 'environment',  label: 'Environment',    emoji: '🌿', img: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80', tags: 'Reforestation · Ocean Cleanup · Wildlife', bg: 'from-emerald-600 to-teal-700' },
  { id: 'humanitarian', label: 'Humanitarian',   emoji: '🤝', img: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=600&q=80', tags: 'Clean Water · Relief · Micro-loans', bg: 'from-amber-600 to-orange-700' },
  { id: 'education',    label: 'Education',      emoji: '📚', img: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&q=80', tags: 'STEM Labs · Scholarships · Teachers', bg: 'from-blue-600 to-indigo-700' },
  { id: 'animal',       label: 'Animal Welfare', emoji: '🐾', img: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=600&q=80', tags: 'Rescue · Anti-poaching · Rewilding', bg: 'from-rose-600 to-pink-700' },
  { id: 'medical',      label: 'Med Research',   emoji: '🏥', img: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=600&q=80', tags: 'Pediatric · Diagnostics · Telehealth', bg: 'from-cyan-600 to-blue-700' },
  { id: 'water',        label: 'Clean Water',    emoji: '💧', img: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=600&q=80', tags: 'Deep Wells · Gravity Pipes · Hygiene', bg: 'from-teal-600 to-cyan-700' },
  { id: 'rescue',       label: 'Crisis Rescue',  emoji: '🚁', img: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=600&q=80', tags: 'Search K9s · Swiftboats · Medics', bg: 'from-orange-600 to-red-700' },
  { id: 'elderly',      label: 'Seniors Care',   emoji: '👴', img: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&q=80', tags: 'Companionship · Walkers · Meals', bg: 'from-rose-600 to-pink-700' },
  { id: 'heritage',     label: 'Art Heritage',   emoji: '🏺', img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80', tags: 'Restorations · Archiving · Stipends', bg: 'from-emerald-600 to-green-700' },
  { id: 'hunger',       label: 'Zero Hunger',    emoji: '🌾', img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=600&q=80', tags: 'Drip Farms · Hydroponics · Seeds', bg: 'from-amber-600 to-yellow-700' }
];

/* ── Particle Canvas ── */
function ParticleField() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let id;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener('resize', resize);
    const pts = Array.from({ length: 55 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.4 + 0.4,
      o: Math.random() * 0.35 + 0.08,
    }));
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(52,211,153,${p.o})`; ctx.fill();
      });
      pts.forEach((a, i) => pts.slice(i + 1).forEach(b => {
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 90) {
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(52,211,153,${0.07 * (1 - d / 90)})`; ctx.lineWidth = 0.5; ctx.stroke();
        }
      }));
      id = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(id); window.removeEventListener('resize', resize); };
  }, []);
  return <canvas ref={ref} className="absolute inset-0 w-full h-full pointer-events-none" />;
}

/* ── Counter animation ── */
function Counter({ to, suffix = '' }) {
  const [v, setV] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        let start = 0;
        const step = to / 60;
        const t = setInterval(() => {
          start += step;
          if (start >= to) { setV(to); clearInterval(t); } else { setV(Math.floor(start)); }
        }, 20);
      }
    }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [to]);
  return <span ref={ref}>{v.toLocaleString()}{suffix}</span>;
}

export default function LandingPage({ onEnterBuilder }) {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setSlide(s => (s + 1) % HERO_SLIDES.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden" style={{ fontFamily: "'Outfit', sans-serif" }}>

      {/* ── NAV ─────────────────────────────────────────────── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4"
        style={{ background: 'rgba(2,6,23,0.75)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="flex items-center space-x-3">
          <div style={{ background: 'linear-gradient(135deg,#22c55e,#06b6d4)', borderRadius: 12, padding: '7px 9px' }}>
            <Heart className="w-4 h-4 text-white" fill="rgba(255,255,255,0.4)" />
          </div>
          <span style={{ fontWeight: 800, fontSize: 17, letterSpacing: -0.5 }}>
            Crowdera <span style={{ color: '#22c55e' }}>RNPO</span>
          </span>
        </div>
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium" style={{ color: '#94a3b8' }}>
          <a href="#features" style={{ transition: 'color 0.2s' }} onMouseOver={e => e.target.style.color = '#fff'} onMouseOut={e => e.target.style.color = '#94a3b8'}>Features</a>
          <a href="#causes"   style={{ transition: 'color 0.2s' }} onMouseOver={e => e.target.style.color = '#fff'} onMouseOut={e => e.target.style.color = '#94a3b8'}>Templates</a>
          <a href="#impact"   style={{ transition: 'color 0.2s' }} onMouseOver={e => e.target.style.color = '#fff'} onMouseOut={e => e.target.style.color = '#94a3b8'}>Impact</a>
        </div>
        <button
          onClick={() => onEnterBuilder()}
          style={{
            background: 'linear-gradient(135deg,#22c55e,#06b6d4)',
            color: '#fff', fontWeight: 700, fontSize: 14,
            padding: '10px 20px', borderRadius: 12, border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: 8,
            boxShadow: '0 4px 24px rgba(34,197,94,0.3)',
            transition: 'transform 0.2s, box-shadow 0.2s',
          }}
          onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(34,197,94,0.4)'; }}
          onMouseOut={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 4px 24px rgba(34,197,94,0.3)'; }}
        >
          <Sparkles className="w-4 h-4" />
          Open Builder
        </button>
      </nav>

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section style={{ position: 'relative', height: '100vh', minHeight: 600, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>

        {/* Sliding background images */}
        <AnimatePresence mode="wait">
          <motion.div key={slide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
            style={{ position: 'absolute', inset: 0, zIndex: 0 }}
          >
            <img
              src={HERO_SLIDES[slide].img}
              alt="Hero"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
            />
          </motion.div>
        </AnimatePresence>

        {/* Dark overlay layers */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 1, background: 'linear-gradient(to bottom, rgba(2,6,23,0.7) 0%, rgba(2,6,23,0.5) 50%, rgba(2,6,23,0.95) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, zIndex: 1, background: 'linear-gradient(to right, rgba(2,6,23,0.8) 0%, transparent 60%)' }} />

        {/* Particles */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 2 }}>
          <ParticleField />
        </div>

        {/* Slide dots */}
        <div style={{ position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)', zIndex: 10, display: 'flex', gap: 8, alignItems: 'center',
          background: 'rgba(0,0,0,0.3)', borderRadius: 99, padding: '6px 14px', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.08)' }}>
          {HERO_SLIDES.map((s, i) => (
            <button key={i} onClick={() => setSlide(i)}
              style={{ width: i === slide ? 28 : 8, height: 6, borderRadius: 99, border: 'none', cursor: 'pointer', transition: 'all 0.4s',
                background: i === slide ? '#22c55e' : 'rgba(255,255,255,0.3)' }} />
          ))}
        </div>

        {/* Content */}
        <div style={{ position: 'relative', zIndex: 3, maxWidth: 860, margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>

          {/* Badge */}
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(34,197,94,0.1)',
              border: '1px solid rgba(34,197,94,0.3)', borderRadius: 99, padding: '6px 18px',
              color: '#4ade80', fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 28 }}>
            <Globe2 className="w-3.5 h-3.5" />
            Crowdera Hackathon 2026 — RNPO Website Templates
          </motion.div>

          {/* Headline */}
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.9, ease: [0.16,1,0.3,1] }}
            style={{ fontSize: 'clamp(40px,7vw,88px)', fontWeight: 900, lineHeight: 1.05, letterSpacing: -2, marginBottom: 24, textShadow: '0 4px 40px rgba(0,0,0,0.5)' }}>
            Build Websites That{' '}
            <span style={{ background: 'linear-gradient(135deg,#4ade80,#22d3ee)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Move Hearts
            </span>
            <br />& Drive Donations
          </motion.h1>

          {/* Subtext */}
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}
            style={{ fontSize: 'clamp(16px,2.2vw,22px)', color: '#cbd5e1', fontWeight: 300, lineHeight: 1.7, maxWidth: 640, margin: '0 auto 40px' }}>
            A fully interactive, real-time website builder for non-profit organizations.
            Switch themes, edit copy, toggle sections — then export clean code.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 }}
            style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center', marginBottom: 56 }}>
            <button onClick={() => onEnterBuilder()}
              style={{
                background: 'linear-gradient(135deg,#22c55e,#06b6d4)', color: '#fff', fontWeight: 800,
                fontSize: 16, padding: '16px 36px', borderRadius: 16, border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 10,
                boxShadow: '0 8px 40px rgba(34,197,94,0.35)', transition: 'all 0.25s',
              }}
              onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 16px 48px rgba(34,197,94,0.45)'; }}
              onMouseOut={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 8px 40px rgba(34,197,94,0.35)'; }}
            >
              <Sparkles className="w-5 h-5" />
              Launch Template Builder
              <ArrowRight className="w-5 h-5" />
            </button>

            <a href="#features"
              style={{
                background: 'rgba(255,255,255,0.08)', color: '#fff', fontWeight: 600,
                fontSize: 16, padding: '16px 32px', borderRadius: 16, border: '1px solid rgba(255,255,255,0.15)',
                cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10,
                backdropFilter: 'blur(10px)', textDecoration: 'none', transition: 'all 0.25s',
              }}
              onMouseOver={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.14)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'; }}
              onMouseOut={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; }}
            >
              See Features
              <ChevronDown className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Stat pills */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0 }}
            style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 24 }}>
            {[['10', 'Template Sections'],['5','Live Themes'],['4','Cause Types'],['1-Click','Code Export']].map(([v, l]) => (
              <div key={l} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 26, fontWeight: 900, color: '#4ade80' }}>{v}</div>
                <div style={{ fontSize: 11, color: '#64748b', fontWeight: 600 }}>{l}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── FEATURES GRID ───────────────────────────────────── */}
      <section id="features" style={{ padding: '100px 24px', background: 'linear-gradient(180deg, #020617 0%, #0f172a 50%, #020617 100%)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            style={{ textAlign: 'center', marginBottom: 72 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, border: '1px solid rgba(34,197,94,0.3)',
              background: 'rgba(34,197,94,0.07)', borderRadius: 99, padding: '6px 18px',
              color: '#4ade80', fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 20 }}>
              <Award className="w-3.5 h-3.5" />
              Platform Features
            </div>
            <h2 style={{ fontSize: 'clamp(32px,5vw,60px)', fontWeight: 900, letterSpacing: -1, marginBottom: 16 }}>
              Everything You Need to{' '}
              <span style={{ background: 'linear-gradient(135deg,#4ade80,#22d3ee)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Win Trust
              </span>
            </h2>
            <p style={{ color: '#94a3b8', fontSize: 18, fontWeight: 300, maxWidth: 540, margin: '0 auto', lineHeight: 1.7 }}>
              From first impression to final donation — our builder covers every touchpoint in the donor journey.
            </p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div key={i}
                  initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                  style={{
                    padding: '32px', borderRadius: 24,
                    background: 'rgba(15,23,42,0.8)',
                    border: '1px solid rgba(255,255,255,0.07)',
                    transition: 'transform 0.3s, border-color 0.3s, box-shadow 0.3s',
                    cursor: 'default',
                  }}
                  whileHover={{ scale: 1.02, y: -4 }}
                >
                  <div style={{ width: 52, height: 52, borderRadius: 16, background: `linear-gradient(135deg,${f.grad.replace('from-','').replace(' to-',', ')})`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20,
                    boxShadow: `0 8px 24px rgba(0,0,0,0.2)` }}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10, color: '#f1f5f9' }}>{f.title}</h3>
                  <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.7, fontWeight: 400 }}>{f.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CAUSE SHOWCASE ──────────────────────────────────── */}
      <section id="causes" style={{ padding: '100px 24px', background: '#0f172a' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            style={{ textAlign: 'center', marginBottom: 64 }}>
            <h2 style={{ fontSize: 'clamp(32px,5vw,60px)', fontWeight: 900, letterSpacing: -1, marginBottom: 16 }}>
              Templates for{' '}
              <span style={{ background: 'linear-gradient(135deg,#4ade80,#22d3ee)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Every Cause
              </span>
            </h2>
            <p style={{ color: '#94a3b8', fontSize: 18, fontWeight: 300, maxWidth: 540, margin: '0 auto', lineHeight: 1.7 }}>
              Four deep content libraries with real photography, impact data, and curated color themes.
            </p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
            {CAUSES.map((c, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                onClick={() => onEnterBuilder(c.id)}
                style={{ borderRadius: 24, overflow: 'hidden', cursor: 'pointer', position: 'relative', height: 300 }}
                whileHover={{ scale: 1.03 }}
              >
                <img src={c.img} alt={c.label}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s', display: 'block' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(2,6,23,0.95) 0%, rgba(2,6,23,0.3) 60%, transparent 100%)' }} />
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '24px 20px' }}>
                  <div style={{ fontSize: 28, marginBottom: 6 }}>{c.emoji}</div>
                  <h3 style={{ fontSize: 18, fontWeight: 800, color: '#fff', marginBottom: 4 }}>{c.label}</h3>
                  <p style={{ fontSize: 12, color: '#94a3b8', marginBottom: 12 }}>{c.tags}</p>
                  <span style={{ fontSize: 12, fontWeight: 700, color: '#4ade80', display: 'flex', alignItems: 'center', gap: 4 }}>
                    Preview Template <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── IMPACT NUMBERS ──────────────────────────────────── */}
      <section id="impact" style={{ padding: '100px 24px', background: '#020617' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 style={{ fontSize: 'clamp(32px,5vw,56px)', fontWeight: 900, letterSpacing: -1, marginBottom: 20 }}>
              Built for Real{' '}
              <span style={{ background: 'linear-gradient(135deg,#4ade80,#22d3ee)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Impact
              </span>
            </h2>
            <p style={{ color: '#64748b', fontSize: 18, fontWeight: 300, marginBottom: 60, lineHeight: 1.7 }}>
              Our template system gives non-profits every tool to tell their story, build trust, and drive action.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 32 }}>
              {[
                { v: 10, s: '+', l: 'Template Sections', icon: Layers },
                { v: 5, s: '', l: 'Live Color Themes', icon: Palette },
                { v: 4, s: '', l: 'Cause Categories', icon: Globe2 },
                { v: 100, s: '%', l: 'Export Ready', icon: Code2 },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div key={i}
                    initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                    style={{ textAlign: 'center', padding: '32px 16px', borderRadius: 24,
                      background: 'rgba(15,23,42,0.6)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <Icon className="w-7 h-7 mx-auto mb-4" style={{ color: '#22c55e' }} />
                    <div style={{ fontSize: 44, fontWeight: 900, color: '#4ade80', lineHeight: 1 }}>
                      {item.v}{item.s}
                    </div>
                    <div style={{ fontSize: 13, color: '#64748b', fontWeight: 600, marginTop: 8 }}>{item.l}</div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FINAL CTA ───────────────────────────────────────── */}
      <section style={{ padding: '120px 24px', textAlign: 'center', position: 'relative', overflow: 'hidden', background: '#0f172a' }}>
        {/* Glow */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
          width: 500, height: 300, background: 'radial-gradient(ellipse, rgba(34,197,94,0.12), transparent)', pointerEvents: 'none' }} />

        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ position: 'relative', zIndex: 1 }}>
          {/* Icon */}
          <div style={{ width: 80, height: 80, borderRadius: 24, margin: '0 auto 32px',
            background: 'linear-gradient(135deg,#22c55e,#06b6d4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 16px 60px rgba(34,197,94,0.35)' }}>
            <Sparkles className="w-9 h-9 text-white" />
          </div>

          <h2 style={{ fontSize: 'clamp(32px,5vw,60px)', fontWeight: 900, letterSpacing: -1, marginBottom: 20 }}>
            Ready to Build Something{' '}
            <span style={{ background: 'linear-gradient(135deg,#4ade80,#22d3ee)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Incredible?
            </span>
          </h2>
          <p style={{ color: '#64748b', fontSize: 20, fontWeight: 300, maxWidth: 560, margin: '0 auto 48px', lineHeight: 1.7 }}>
            Start building your non-profit's website in seconds. No code required. Full customization. Winning design.
          </p>

          <button onClick={onEnterBuilder}
            style={{
              background: 'linear-gradient(135deg,#22c55e,#06b6d4)', color: '#fff', fontWeight: 800,
              fontSize: 18, padding: '18px 48px', borderRadius: 20, border: 'none', cursor: 'pointer',
              display: 'inline-flex', alignItems: 'center', gap: 12,
              boxShadow: '0 12px 48px rgba(34,197,94,0.4)', transition: 'all 0.25s',
            }}
            onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 20px 64px rgba(34,197,94,0.5)'; }}
            onMouseOut={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 12px 48px rgba(34,197,94,0.4)'; }}
          >
            <Sparkles className="w-6 h-6" />
            Launch Template Builder Now
            <ArrowRight className="w-6 h-6" />
          </button>
        </motion.div>
      </section>

    </div>
  );
}
