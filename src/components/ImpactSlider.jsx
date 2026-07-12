import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Zap, TrendingUp, Users, Droplets, BookOpen, TreePine, Shield } from 'lucide-react';

/* ── Impact tiers per cause ─────────────────────────────── */
const CAUSES_CONFIG = {
  environment: {
    label: 'Environment',
    color: '#22c55e',
    colorLight: 'rgba(34,197,94,0.12)',
    colorBorder: 'rgba(34,197,94,0.25)',
    bg: 'linear-gradient(135deg, #22c55e, #06b6d4)',
    glow: 'rgba(34,197,94,0.3)',
    tiers: [
      { minAmt: 5,   icon: TreePine,   label: 'Native Trees Planted',       formula: v => Math.floor(v / 5),           unit: 'trees',   desc: 'Native saplings planted to rebuild biodiverse forest corridors.' },
      { minAmt: 25,  icon: Droplets,   label: 'Ocean Plastic Removed',      formula: v => Math.floor(v / 2) + ' kg',   unit: '',        desc: 'Kilograms of plastic extracted from ocean reefs.' },
      { minAmt: 75,  icon: Shield,     label: 'Acres Under Protection',     formula: v => Math.floor(v / 75),          unit: 'acres',   desc: 'Forest acres secured with satellite and ranger patrols.' },
      { minAmt: 200, icon: Users,      label: 'Rangers Equipped',           formula: v => Math.floor(v / 200),         unit: 'rangers', desc: 'Indigenous rangers equipped with radios and field gear.' },
    ],
  },
  humanitarian: {
    label: 'Humanitarian',
    color: '#f97316',
    colorLight: 'rgba(249,115,22,0.12)',
    colorBorder: 'rgba(249,115,22,0.25)',
    bg: 'linear-gradient(135deg, #f97316, #eab308)',
    glow: 'rgba(249,115,22,0.3)',
    tiers: [
      { minAmt: 5,   icon: Heart,      label: 'Nutrition Packs Delivered',  formula: v => Math.floor(v / 3),           unit: 'packs',   desc: 'Emergency high-protein nutrition packs for displaced families.' },
      { minAmt: 20,  icon: Droplets,   label: 'Days of Clean Water',        formula: v => Math.floor(v * 4),           unit: 'days',    desc: 'Days of purified drinking water provided to one family.' },
      { minAmt: 75,  icon: Users,      label: 'Medical Consultations',      formula: v => Math.floor(v / 25),          unit: 'visits',  desc: 'Medical visits at our mobile healthcare outposts.' },
      { minAmt: 200, icon: Shield,     label: 'Relief Packages Deployed',   formula: v => Math.floor(v / 200),         unit: 'kits',    desc: 'Complete shelter, food, and sanitation packages for families.' },
    ],
  },
  education: {
    label: 'Education',
    color: '#3b82f6',
    colorLight: 'rgba(59,130,246,0.12)',
    colorBorder: 'rgba(59,130,246,0.25)',
    bg: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
    glow: 'rgba(59,130,246,0.3)',
    tiers: [
      { minAmt: 5,   icon: BookOpen,   label: 'Textbooks Provided',         formula: v => Math.floor(v / 5),           unit: 'books',   desc: 'Textbooks, notebooks, and supplies provided to students.' },
      { minAmt: 20,  icon: Zap,        label: 'Coding Camp Days Funded',    formula: v => Math.floor(v / 10),          unit: 'days',    desc: 'Days of hands-on STEM and coding workshop access.' },
      { minAmt: 75,  icon: TrendingUp, label: 'Scholarship Weeks Granted',  formula: v => Math.floor(v / 75),          unit: 'weeks',   desc: 'Weeks of fully-funded secondary school scholarships.' },
      { minAmt: 200, icon: Users,      label: 'Laptops Deployed',           formula: v => Math.floor(v / 200),         unit: 'laptops', desc: 'Solar-powered laptops shipped to off-grid schools.' },
    ],
  },
  animal: {
    label: 'Animal Welfare',
    color: '#f43f5e',
    colorLight: 'rgba(244,63,94,0.12)',
    colorBorder: 'rgba(244,63,94,0.25)',
    bg: 'linear-gradient(135deg, #f43f5e, #ec4899)',
    glow: 'rgba(244,63,94,0.3)',
    tiers: [
      { minAmt: 5,   icon: Heart,      label: 'Vaccinations Administered',  formula: v => Math.floor(v / 5),           unit: 'animals', desc: 'Wildlife safety vaccinations to protect endangered species.' },
      { minAmt: 20,  icon: Shield,     label: 'Anti-Poaching Patrol Hours', formula: v => Math.floor(v * 2),           unit: 'hours',   desc: 'Patrol hours inside protected wildlife territories.' },
      { minAmt: 75,  icon: TrendingUp, label: 'Emergency Surgeries',        formula: v => Math.floor(v / 75),          unit: 'ops',     desc: 'Wildlife surgical procedures funded at our trauma center.' },
      { minAmt: 200, icon: Users,      label: 'K9 Patrol Shifts Covered',   formula: v => Math.floor(v / 200),         unit: 'shifts',  desc: 'Scent-hound shifts tracking illegal poachers in forests.' },
    ],
  },
  medical: {
    label: 'Medical Research',
    color: '#06b6d4',
    colorLight: 'rgba(6,182,212,0.12)',
    colorBorder: 'rgba(6,182,212,0.25)',
    bg: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
    glow: 'rgba(6,182,212,0.3)',
    tiers: [
      { minAmt: 5,   icon: Heart,      label: 'Medicine Vials Shipped',     formula: v => Math.floor(v / 2.5),         unit: 'vials',   desc: 'Vials of essential antibiotics and vaccines shipped to village clinics.' },
      { minAmt: 25,  icon: Users,      label: 'Health Worker PPE Kits',     formula: v => Math.floor(v / 25),          unit: 'kits',    desc: 'Complete personal protective equipment kits for front-line medics.' },
      { minAmt: 100, icon: Shield,     label: 'Telehealth Consultations',   formula: v => Math.floor(v / 50),          unit: 'visits',  desc: 'Satellite consultations connecting remote clinics with city specialists.' },
    ],
  },
  water: {
    label: 'Clean Water',
    color: '#06b6d4',
    colorLight: 'rgba(6,182,212,0.12)',
    colorBorder: 'rgba(6,182,212,0.25)',
    bg: 'linear-gradient(135deg, #06b6d4, #0891b2)',
    glow: 'rgba(6,182,212,0.3)',
    tiers: [
      { minAmt: 5,   icon: Droplets,   label: 'Water Purification Tablets', formula: v => Math.floor(v * 10),          unit: 'tablets', desc: 'Chlorine purification tablets, each cleaning 10 liters of dirty water.' },
      { minAmt: 50,  icon: Shield,     label: 'Family Filtration Units',    formula: v => Math.floor(v / 50),          unit: 'filters', desc: 'High-efficiency gravity water filters for rural household use.' },
      { minAmt: 250, icon: Users,      label: 'Deep Aquifer Well Shares',   formula: v => Math.floor(v / 250),         unit: 'shares',  desc: 'Co-funding shares to drill deep aquifer mechanical water wells.' },
    ],
  },
  rescue: {
    label: 'Crisis Rescue',
    color: '#f97316',
    colorLight: 'rgba(249,115,22,0.12)',
    colorBorder: 'rgba(249,115,22,0.25)',
    bg: 'linear-gradient(135deg, #f97316, #ea580c)',
    glow: 'rgba(249,115,22,0.3)',
    tiers: [
      { minAmt: 5,   icon: Heart,      label: 'First-Aid Traumas Handled',  formula: v => Math.floor(v / 5),           unit: 'kits',    desc: 'Standard field dressing and rapid emergency trauma supply packages.' },
      { minAmt: 50,  icon: Zap,        label: 'Drone Survey Flight Minutes', formula: v => Math.floor(v * 2),          unit: 'minutes', desc: 'Aerial drone flight time to map landslide zones and locate survivors.' },
      { minAmt: 250, icon: Users,      label: 'Swiftboat Rescue Deployments', formula: v => Math.floor(v / 250),        unit: 'shifts',  desc: 'Rigid inflatable boat crew shifts launched into active flood zones.' },
    ],
  },
  elderly: {
    label: 'Seniors Care',
    color: '#f43f5e',
    colorLight: 'rgba(244,63,94,0.12)',
    colorBorder: 'rgba(244,63,94,0.25)',
    bg: 'linear-gradient(135deg, #f43f5e, #fb7185)',
    glow: 'rgba(244,63,94,0.3)',
    tiers: [
      { minAmt: 5,   icon: Heart,      label: 'Hot Meals Delivered',        formula: v => Math.floor(v / 4),           unit: 'meals',   desc: 'Freshly cooked nutritious hot meals delivered directly to senior homes.' },
      { minAmt: 40,  icon: Users,      label: 'Companionship Hours',        formula: v => Math.floor(v / 10),          unit: 'hours',   desc: 'Hours of visits, conversation, and health check checkups.' },
      { minAmt: 150, icon: Shield,     label: 'Assisted Walkers Funded',    formula: v => Math.floor(v / 150),         unit: 'walkers', desc: 'Geriatric orthopedic walker frames distributed to low-income elders.' },
    ],
  },
  heritage: {
    label: 'Art Heritage',
    color: '#22c55e',
    colorLight: 'rgba(34,197,94,0.12)',
    colorBorder: 'rgba(34,197,94,0.25)',
    bg: 'linear-gradient(135deg, #22c55e, #15803d)',
    glow: 'rgba(34,197,94,0.3)',
    tiers: [
      { minAmt: 5,   icon: BookOpen,   label: 'Oral Stories Archived',      formula: v => Math.floor(v / 5),           unit: 'stories', desc: 'Audio recordings of local folklore and heritage dialects preserved.' },
      { minAmt: 50,  icon: Users,      label: 'Artisan Workshop Stipends',  formula: v => Math.floor(v / 25),          unit: 'days',    desc: 'Daily stipends paid to elders teaching young students traditional weaving.' },
      { minAmt: 200, icon: Shield,     label: 'Historic Temple Laser Maps',  formula: v => Math.floor(v / 200),         unit: 'scans',   desc: 'High precision 3D LIDAR scans to map decaying historic facades.' },
    ],
  },
  hunger: {
    label: 'Zero Hunger',
    color: '#f97316',
    colorLight: 'rgba(249,115,22,0.12)',
    colorBorder: 'rgba(249,115,22,0.25)',
    bg: 'linear-gradient(135deg, #f97316, #f59e0b)',
    glow: 'rgba(249,115,22,0.3)',
    tiers: [
      { minAmt: 5,   icon: TreePine,   label: 'Organic Seed Packages',      formula: v => Math.floor(v / 2.5),         unit: 'packs',   desc: 'Packs of organic, high-yield vegetable seeds distributed to farmers.' },
      { minAmt: 30,  icon: Droplets,   label: 'Drip Farm Irrigation Hose',  formula: v => Math.floor(v * 3) + ' m',    unit: '',        desc: 'Meters of rubber drip hose layout to implement micro-irrigation.' },
      { minAmt: 150, icon: Users,      label: 'Hydroponic Grow Beds',       formula: v => Math.floor(v / 150),         unit: 'beds',    desc: 'Complete vertical hydroponic grow beds configured in city centers.' },
    ],
  },
};

function getActiveTier(amount, tiers) {
  for (let i = tiers.length - 1; i >= 0; i--) {
    if (amount >= tiers[i].minAmt) return tiers[i];
  }
  return tiers[0];
}

export default function ImpactSlider({ cause = 'environment', onDonateClick }) {
  const [amount, setAmount] = useState(25);
  const cfg = CAUSES_CONFIG[cause] || CAUSES_CONFIG.environment;
  const tier = getActiveTier(amount, cfg.tiers);
  const Icon = tier.icon;
  const impact = tier.formula(amount);
  const pct = ((amount - 5) / (500 - 5)) * 100;

  const PRESETS = [10, 25, 50, 100, 250, 500];

  return (
    <section style={{ padding: '80px 0', background: '#020617', position: 'relative', overflow: 'hidden' }}>
      {/* Ambient glow */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%,-50%)',
        width: 700, height: 400,
        background: `radial-gradient(ellipse, ${cfg.glow}, transparent 70%)`,
        pointerEvents: 'none', opacity: 0.35,
      }} />

      <div style={{ maxWidth: 720, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: 48 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            border: `1px solid ${cfg.colorBorder}`, background: cfg.colorLight,
            borderRadius: 99, padding: '6px 18px', color: cfg.color,
            fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 20,
          }}>
            <Zap className="w-3.5 h-3.5" />
            Interactive Impact Calculator
          </div>
          <h2 style={{ fontSize: 'clamp(28px,4vw,48px)', fontWeight: 900, color: '#f1f5f9', letterSpacing: -1, marginBottom: 12 }}>
            See Your Money at Work
          </h2>
          <p style={{ color: '#64748b', fontSize: 16, fontWeight: 300, lineHeight: 1.7 }}>
            Drag the slider to see exactly what your donation funds on the ground.
          </p>
        </motion.div>

        {/* Card */}
        <motion.div initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
          style={{
            background: 'rgba(15,23,42,0.95)',
            border: `1px solid ${cfg.colorBorder}`,
            borderRadius: 28,
            padding: 40,
            boxShadow: `0 32px 80px rgba(0,0,0,0.4), 0 0 0 1px ${cfg.colorBorder}`,
          }}>

          {/* Amount Display */}
          <div style={{ textAlign: 'center', marginBottom: 36 }}>
            <AnimatePresence mode="wait">
              <motion.div key={amount}
                initial={{ scale: 1.2, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                style={{ fontSize: 'clamp(60px,10vw,96px)', fontWeight: 900, lineHeight: 1,
                  background: cfg.bg, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                ${amount}
              </motion.div>
            </AnimatePresence>
            <div style={{ fontSize: 13, color: '#475569', fontWeight: 600, marginTop: 6 }}>one-time donation</div>
          </div>

          {/* Slider */}
          <div style={{ position: 'relative', marginBottom: 32 }}>
            {/* Track */}
            <div style={{ position: 'relative', height: 10, background: 'rgba(255,255,255,0.06)', borderRadius: 99, overflow: 'hidden' }}>
              <motion.div layout style={{ height: '100%', width: `${pct}%`, background: cfg.bg, borderRadius: 99 }} />
            </div>
            {/* Thumb */}
            <motion.div layout style={{
              position: 'absolute', top: '50%', left: `calc(${pct}% - 14px)`,
              transform: 'translateY(-50%)',
              width: 28, height: 28, borderRadius: '50%',
              background: cfg.bg, border: '4px solid #020617',
              boxShadow: `0 0 0 2px ${cfg.colorBorder}, 0 4px 16px rgba(0,0,0,0.4)`,
              pointerEvents: 'none',
            }} />
            {/* Input */}
            <input type="range" min={5} max={500} step={5} value={amount}
              onChange={e => setAmount(Number(e.target.value))}
              style={{
                position: 'absolute', inset: 0, width: '100%', height: '100%',
                opacity: 0, cursor: 'pointer', margin: 0,
              }} />
          </div>

          {/* Presets */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginBottom: 32 }}>
            {PRESETS.map(v => (
              <button key={v} onClick={() => setAmount(v)}
                style={{
                  padding: '8px 18px', borderRadius: 12, fontWeight: 700, fontSize: 13,
                  cursor: 'pointer', transition: 'all 0.2s',
                  background: amount === v ? cfg.bg : 'rgba(255,255,255,0.04)',
                  border: amount === v ? '1px solid transparent' : `1px solid rgba(255,255,255,0.1)`,
                  color: amount === v ? '#fff' : '#94a3b8',
                  boxShadow: amount === v ? `0 4px 20px ${cfg.glow}` : 'none',
                }}>
                ${v}
              </button>
            ))}
          </div>

          {/* Impact Result Card */}
          <AnimatePresence mode="wait">
            <motion.div key={tier.label}
              initial={{ opacity: 0, y: 16, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }}
              style={{
                borderRadius: 20, padding: 32, textAlign: 'center',
                background: cfg.colorLight,
                border: `1px solid ${cfg.colorBorder}`,
                position: 'relative', overflow: 'hidden',
              }}>

              {/* Icon */}
              <div style={{
                width: 64, height: 64, borderRadius: 18, background: cfg.bg,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 20px', boxShadow: `0 8px 32px ${cfg.glow}`,
              }}>
                <Icon className="w-8 h-8 text-white" />
              </div>

              {/* Impact number */}
              <motion.div key={String(impact) + tier.label}
                initial={{ scale: 1.25, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                style={{ fontSize: 'clamp(36px,6vw,60px)', fontWeight: 900, marginBottom: 8,
                  background: cfg.bg, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                {impact} {tier.unit}
              </motion.div>

              <h3 style={{ fontSize: 20, fontWeight: 700, color: '#f1f5f9', marginBottom: 8 }}>{tier.label}</h3>
              <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.7, maxWidth: 380, margin: '0 auto' }}>{tier.desc}</p>
            </motion.div>
          </AnimatePresence>

          {/* Donate Button */}
          <button onClick={onDonateClick}
            style={{
              width: '100%', marginTop: 24, padding: '16px 0', borderRadius: 18,
              fontWeight: 800, fontSize: 16, color: '#fff',
              background: cfg.bg, border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
              boxShadow: `0 8px 32px ${cfg.glow}`, transition: 'all 0.25s',
            }}
            onMouseOver={e => { e.currentTarget.style.opacity = '0.9'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseOut={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'none'; }}
          >
            <Heart className="w-5 h-5" fill="rgba(255,255,255,0.4)" />
            Donate ${amount} — Make This Impact
          </button>
        </motion.div>
      </div>
    </section>
  );
}
