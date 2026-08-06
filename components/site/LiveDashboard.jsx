'use client';

import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Target, Search, Percent } from 'lucide-react';

const TABS = [
  { id: 'revenue', label: 'Revenue', icon: Activity },
  { id: 'ppc', label: 'PPC', icon: Target },
  { id: 'keywords', label: 'Keywords', icon: Search },
  { id: 'tacos', label: 'TACOS', icon: Percent },
];

function LineChart({ data, color = '#FF9900', height = 180 }) {
  const w = 700;
  const max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = height - ((v - min) / (max - min || 1)) * (height - 20) - 10;
    return `${x},${y}`;
  });
  const path = `M ${pts.join(' L ')}`;
  const area = `M 0,${height} L ${pts.join(' L ')} L ${w},${height} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${height}`} className="w-full" preserveAspectRatio="none" style={{ height }}>
      <defs>
        <linearGradient id="live-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
        <linearGradient id="live-stroke" x1="0" x2="1">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="100%" stopColor={color} />
        </linearGradient>
      </defs>
      {[0.25,0.5,0.75].map((f) => (
        <line key={f} x1="0" x2={w} y1={height*f} y2={height*f} stroke="rgba(255,255,255,0.05)" />
      ))}
      <path d={area} fill="url(#live-area)" />
      <motion.path
        key={data.join(',')}
        d={path} fill="none" stroke="url(#live-stroke)" strokeWidth="2.5" strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.6, ease: 'easeOut' }}
      />
    </svg>
  );
}

function Bars({ data, color = '#FF9900' }) {
  const max = Math.max(...data);
  return (
    <div className="flex items-end gap-2 h-40">
      {data.map((v, i) => (
        <motion.div
          key={i}
          initial={{ height: 0 }}
          whileInView={{ height: `${(v/max)*100}%` }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.05, duration: 0.7 }}
          className="flex-1 rounded-t-md bg-gradient-to-t from-purple-500 to-[#FF9900]"
          style={{ minHeight: 4 }}
        />
      ))}
    </div>
  );
}

export default function LiveDashboard() {
  const [tab, setTab] = useState('revenue');

  const data = useMemo(() => ({
    revenue: {
      title: 'Revenue', big: '₹4.82 Cr', delta: '+38.2% MoM',
      chart: [180,205,222,240,265,290,320,355,388,412,445,482],
      kpis: [
        { k: 'Orders', v: '18,204', d: '+22%' },
        { k: 'AOV', v: '₹2,648', d: '+13%' },
        { k: 'Refund %', v: '2.1%', d: '-0.8%' },
        { k: 'Sessions', v: '412K', d: '+31%' },
      ],
    },
    ppc: {
      title: 'PPC', big: 'ROAS 6.8x', delta: '+142% YoY',
      chart: [2.1,2.6,3.0,3.4,3.9,4.4,4.9,5.3,5.7,6.1,6.5,6.8],
      kpis: [
        { k: 'Spend', v: '₹8.4L', d: '-12%' },
        { k: 'Sales from Ads', v: '₹57L', d: '+68%' },
        { k: 'CPC', v: '₹12.4', d: '-18%' },
        { k: 'CTR', v: '1.94%', d: '+22%' },
      ],
    },
    keywords: {
      title: 'Top Keywords', big: '#3 avg. rank', delta: '↑ 47 positions',
      chart: null,
      keywords: [
        { k: 'wireless earbuds', r: 3, s: 92 },
        { k: 'noise cancelling headphones', r: 7, s: 84 },
        { k: 'gaming headset', r: 12, s: 71 },
        { k: 'bluetooth speaker', r: 5, s: 88 },
        { k: 'workout earbuds', r: 2, s: 96 },
        { k: 'true wireless', r: 9, s: 78 },
      ],
    },
    tacos: {
      title: 'TACOS', big: '8.4%', delta: '-9.2 pts',
      chart: [22,20,18,17,15,14,13,12,11,10,9,8.4],
      kpis: [
        { k: 'Total Sales', v: '₹4.82Cr', d: '+38%' },
        { k: 'Ad Spend', v: '₹8.4L', d: '-12%' },
        { k: 'Organic %', v: '82%', d: '+9%' },
        { k: 'Brand Share', v: '31%', d: '+7%' },
      ],
    },
  }), []);

  const cur = data[tab];

  return (
    <section id="live" className="relative py-24 md:py-32 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-[12.5px] text-white/70">
              <Activity className="h-3.5 w-3.5 text-[#FF9900]" />
              Live analytics preview
            </div>
            <h2 className="mt-5 text-[36px] md:text-[52px] leading-[1.02] font-semibold tracking-[-0.03em] max-w-2xl">
              The console your board <span className="text-gradient-orange">actually wants to see.</span>
            </h2>
          </div>
          <p className="text-[15px] text-white/55 max-w-sm">
            One dashboard for revenue, PPC, keyword rank and TACOS — stitched from Seller Central, Ads API and DSP.
          </p>
        </div>

        <div className="mt-10 rounded-3xl glass-strong p-4 md:p-6">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = t.id === tab;
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13.5px] font-medium transition-all whitespace-nowrap ${
                    active ? 'bg-[#FF9900] text-black shadow-[0_10px_30px_-10px_rgba(255,153,0,0.6)]' : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {t.label}
                </button>
              );
            })}
            <div className="ml-auto hidden md:flex items-center gap-1.5 text-[11.5px] text-emerald-400 pr-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 pulse-glow" /> Streaming
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="mt-5"
            >
              <div className="flex items-end justify-between">
                <div>
                  <div className="text-[13px] text-white/55">{cur.title} · Last 12 months</div>
                  <div className="mt-1 text-[36px] md:text-[44px] font-semibold tracking-tight text-gradient-orange leading-none">{cur.big}</div>
                  <div className="mt-1 text-emerald-400 text-[13px]">{cur.delta}</div>
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-white/[0.02] border border-white/5 p-4">
                {tab === 'keywords' ? (
                  <div className="space-y-3">
                    {cur.keywords.map((k, i) => (
                      <motion.div
                        key={k.k}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.06 }}
                        className="flex items-center gap-4"
                      >
                        <div className="w-8 text-[12px] font-semibold text-[#FF9900]">#{k.r}</div>
                        <div className="flex-1">
                          <div className="flex justify-between text-[13px]">
                            <span className="text-white/85">{k.k}</span>
                            <span className="text-white/50 tabular-nums">{k.s}% share</span>
                          </div>
                          <div className="mt-1.5 h-1.5 rounded-full bg-white/10 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${k.s}%` }}
                              transition={{ delay: i * 0.06 + 0.2, duration: 0.9 }}
                              className="h-full bg-gradient-to-r from-purple-500 to-[#FF9900]"
                            />
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : tab === 'tacos' ? (
                  <Bars data={cur.chart} />
                ) : (
                  <LineChart data={cur.chart} height={200} />
                )}
              </div>

              {cur.kpis && (
                <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
                  {cur.kpis.map((k) => (
                    <div key={k.k} className="rounded-xl bg-white/[0.03] border border-white/5 p-3">
                      <div className="text-[10.5px] text-white/45 uppercase tracking-wider">{k.k}</div>
                      <div className="mt-1 text-[18px] font-semibold">{k.v}</div>
                      <div className="text-[11px] mt-0.5 text-emerald-400">{k.d}</div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
