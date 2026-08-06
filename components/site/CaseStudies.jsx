'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, TrendingUp, ArrowUpRight, Star } from 'lucide-react';
import { openContact } from '@/lib/contact';

const cases = [
  {
    id: 1, brand: 'Aura Wellness', category: 'Health & Beauty', badge: 'D2C',
    before: 12, after: 87, unit: '₹L / mo', tag: 'Revenue', months: 8,
    metrics: [
      { k: 'Revenue Growth', v: '+624%' },
      { k: 'ROAS', v: '2.1x → 6.8x' },
      { k: 'Organic Rank', v: '#47 → #3' },
      { k: 'ACOS', v: '32% → 11%' },
    ],
    story: 'Aura had scaled to ₹12L/mo but was stuck. We rebuilt their catalog architecture, launched a full-funnel DSP strategy and cleaned up 400+ negative keywords — quadrupling revenue in 8 months.',
    accent: 'from-[#FF9900] to-[#FF6A00]',
    graph: [10,12,14,18,22,30,42,55,68,75,82,87],
  },
  {
    id: 2, brand: 'PeakGear Sports', category: 'Sports & Outdoors', badge: 'Category Leader',
    before: 45, after: 210, unit: '₹L / mo', tag: 'Revenue', months: 6,
    metrics: [
      { k: 'Revenue Growth', v: '+366%' },
      { k: 'ROAS', v: '3.2x → 8.4x' },
      { k: 'PPC Efficiency', v: '+118%' },
      { k: 'BSR', v: '#312 → #4' },
    ],
    story: 'Peak had strong products but poor visibility. We overhauled A+ content, launched Sponsored Brand video and dominated 12 core keyword clusters — becoming the category leader.',
    accent: 'from-purple-500 to-[#FF9900]',
    graph: [40,45,52,68,90,120,148,170,188,200,205,210],
  },
  {
    id: 3, brand: 'NovaKitchen', category: 'Home & Kitchen', badge: 'Global Expansion',
    before: 8, after: 62, unit: '₹L / mo', tag: 'Revenue', months: 10,
    metrics: [
      { k: 'Revenue Growth', v: '+675%' },
      { k: 'Markets', v: 'IN → IN+US+UAE' },
      { k: 'ROAS', v: '1.8x → 5.6x' },
      { k: 'Conversion Rate', v: '+92%' },
    ],
    story: 'From India-only to a global kitchenware brand across three marketplaces. We built the launch playbook, localized listings and orchestrated a synchronized ad-launch across geographies.',
    accent: 'from-sky-500 to-emerald-400',
    graph: [7,8,10,14,20,28,35,42,50,55,59,62],
  },
  {
    id: 4, brand: 'Zenith Beauty', category: 'Personal Care', badge: 'Bestseller',
    before: 20, after: 145, unit: '₹L / mo', tag: 'Revenue', months: 7,
    metrics: [
      { k: 'Revenue Growth', v: '+625%' },
      { k: 'Reviews', v: '312 → 4,820' },
      { k: 'ROAS', v: '2.6x → 7.1x' },
      { k: 'TACOS', v: '18% → 6.4%' },
    ],
    story: 'Zenith reached #1 bestseller in their subcategory within 7 months. We used a compliant review generation strategy, PPC harvesting and defensive brand campaigns to lock in the position.',
    accent: 'from-pink-500 to-[#FF9900]',
    graph: [18,20,24,32,45,60,80,100,118,132,140,145],
  },
];

function MiniGraph({ data, accent }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const w = 300, h = 90;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / (max - min || 1)) * (h - 10) - 5;
    return `${x},${y}`;
  });
  const path = `M ${pts.join(' L ')}`;
  const area = `M 0,${h} L ${pts.join(' L ')} L ${w},${h} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-24">
      <defs>
        <linearGradient id={`grad-${accent}`} x1="0" x2="1">
          <stop offset="0%" stopColor="#FF9900" />
          <stop offset="100%" stopColor="#a855f7" />
        </linearGradient>
        <linearGradient id={`area-${accent}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FF9900" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#FF9900" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#area-${accent})`} />
      <motion.path
        d={path}
        fill="none"
        stroke={`url(#grad-${accent})`}
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.8, ease: 'easeOut' }}
      />
    </svg>
  );
}

export default function CaseStudies() {
  const [active, setActive] = useState(null);
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setActive(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  return (
    <section id="case-studies" className="relative py-24 md:py-32 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-[12.5px] text-white/70">
              <TrendingUp className="h-3.5 w-3.5 text-[#FF9900]" />
              Real brands · Real numbers
            </div>
            <h2 className="mt-5 text-[36px] md:text-[52px] leading-[1.02] font-semibold tracking-[-0.03em] max-w-2xl">
              Case studies that <span className="text-gradient-orange">move the P&amp;L.</span>
            </h2>
          </div>
          <p className="text-[15px] text-white/55 max-w-sm">
            Every result below is verified with Amazon Seller Central data. Click any card to see the full transformation.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-5">
          {cases.map((c, i) => (
            <motion.button
              key={c.id}
              onClick={() => setActive(c)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="group text-left relative rounded-3xl glass p-6 md:p-7 hover:border-white/15 transition-all overflow-hidden"
            >
              <div className={`absolute -top-24 -right-24 h-56 w-56 rounded-full bg-gradient-to-br ${c.accent} opacity-20 blur-3xl group-hover:opacity-40 transition`} />
              <div className="flex items-center justify-between">
                <span className="text-[11px] px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-white/70">{c.category}</span>
                <ArrowUpRight className="h-5 w-5 text-white/30 group-hover:text-[#FF9900] group-hover:-translate-y-1 group-hover:translate-x-1 transition" />
              </div>
              <div className="mt-4 text-[24px] md:text-[28px] font-semibold tracking-tight">{c.brand}</div>
              <div className="text-[13px] text-white/50">{c.badge} · {c.months} months</div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white/[0.03] border border-white/5 p-3">
                  <div className="text-[10.5px] text-white/45 uppercase tracking-wider">Before</div>
                  <div className="mt-1 text-[22px] font-semibold text-white/70">₹{c.before}L</div>
                </div>
                <div className="rounded-xl bg-gradient-to-br from-[#FF9900]/15 to-transparent border border-[#FF9900]/25 p-3">
                  <div className="text-[10.5px] text-[#FF9900] uppercase tracking-wider">After</div>
                  <div className="mt-1 text-[22px] font-semibold text-gradient-orange">₹{c.after}L</div>
                </div>
              </div>

              <div className="mt-4">
                <MiniGraph data={c.graph} accent={c.id} />
              </div>

              <div className="mt-3 flex items-center justify-between text-[12.5px]">
                <span className="text-emerald-400 font-semibold">{c.metrics[0].v} {c.metrics[0].k.toLowerCase()}</span>
                <span className="text-white/40 group-hover:text-white transition">View case →</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center p-4"
          >
            <div className="absolute inset-0 bg-black/75 backdrop-blur-md" onClick={() => setActive(null)} />
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.97 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl glass-strong p-6 md:p-9"
            >
              <button onClick={() => setActive(null)} className="absolute right-4 top-4 h-9 w-9 rounded-full glass flex items-center justify-center hover:bg-white/10 transition" aria-label="Close">
                <X className="h-4 w-4" />
              </button>
              <span className="text-[11px] px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-white/70">{active.category} · {active.badge}</span>
              <h3 className="mt-3 text-[32px] md:text-[42px] font-semibold tracking-tight">{active.brand}</h3>
              <p className="mt-3 text-[15.5px] text-white/65 leading-relaxed max-w-2xl">{active.story}</p>

              <div className="mt-6 rounded-2xl bg-white/[0.02] border border-white/5 p-5">
                <div className="flex items-center justify-between text-[13px]">
                  <div className="text-white/60">Monthly revenue · {active.months}-month trajectory</div>
                  <div className="text-emerald-400 font-semibold">↑ {Math.round(((active.after-active.before)/active.before)*100)}%</div>
                </div>
                <MiniGraph data={active.graph} accent={`m-${active.id}`} />
                <div className="flex justify-between text-[11px] text-white/40 mt-1">
                  <span>M0 · ₹{active.before}L</span>
                  <span>M{active.months} · ₹{active.after}L</span>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-3">
                {active.metrics.map((m) => (
                  <div key={m.k} className="rounded-xl bg-white/[0.03] border border-white/5 p-3">
                    <div className="text-[10.5px] text-white/45 uppercase tracking-wider">{m.k}</div>
                    <div className="mt-1 text-[16px] font-semibold text-gradient-orange">{m.v}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-1">
                {[0,1,2,3,4].map(i => <Star key={i} className="h-4 w-4 fill-[#FF9900] text-[#FF9900]" />)}
                <span className="ml-2 text-[13px] text-white/60">Verified by founder</span>
              </div>

              <button
                onClick={() => { setActive(null); openContact(`Interested in results similar to ${active.brand}.`); }}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#FF9900] text-black px-5 py-3.5 font-semibold text-[14.5px] btn-magnetic hover:bg-[#ffad33]"
              >
                Get results like this for your brand
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
