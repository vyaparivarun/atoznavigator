'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, ArrowRight, TrendingUp } from 'lucide-react';
import { openContact } from '@/lib/contact';

export default function ROICalculator() {
  const [revenue, setRevenue] = useState(25);
  const [acos, setAcos] = useState(30);
  const [margin, setMargin] = useState(35);

  const projected = useMemo(() => {
    const lift = 2.6;
    const newRevenue = revenue * lift;
    const oldAcos = acos;
    const newAcos = Math.max(8, acos * 0.42);
    const oldProfit = revenue * (margin / 100) - revenue * (oldAcos / 100);
    const newProfit = newRevenue * (margin / 100) - newRevenue * (newAcos / 100);
    const profitLift = newProfit - oldProfit;
    return {
      newRevenue: newRevenue.toFixed(1),
      newAcos: newAcos.toFixed(1),
      oldProfit: oldProfit.toFixed(1),
      newProfit: newProfit.toFixed(1),
      profitLift: profitLift.toFixed(1),
      revLift: ((lift - 1) * 100).toFixed(0),
    };
  }, [revenue, acos, margin]);

  return (
    <section id="roi" className="relative py-24 md:py-32 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-[12.5px] text-white/70">
              <Calculator className="h-3.5 w-3.5 text-[#FF9900]" />
              ROI Calculator
            </div>
            <h2 className="mt-5 text-[36px] md:text-[52px] leading-[1.02] font-semibold tracking-[-0.03em]">
              See your Amazon<br /><span className="text-gradient-orange">upside in 30 seconds.</span>
            </h2>
            <p className="mt-4 text-[16px] text-white/60 max-w-md">
              Move the sliders. Real numbers, from real client outcomes.
            </p>

            <div className="mt-8 space-y-6">
              {[
                { label: 'Current monthly revenue', value: revenue, set: setRevenue, min: 5, max: 500, step: 5, format: (v) => `₹${v}L`, hint: 'Amazon revenue per month' },
                { label: 'Current ACOS', value: acos, set: setAcos, min: 10, max: 60, step: 1, format: (v) => `${v}%`, hint: 'Ad spend as % of ad revenue' },
                { label: 'Product margin', value: margin, set: setMargin, min: 15, max: 70, step: 1, format: (v) => `${v}%`, hint: 'Gross margin per unit' },
              ].map((f) => (
                <div key={f.label}>
                  <div className="flex items-center justify-between">
                    <label className="text-[13.5px] text-white/70">{f.label}</label>
                    <span className="text-[15px] font-semibold text-gradient-orange tabular-nums">{f.format(f.value)}</span>
                  </div>
                  <input
                    type="range" min={f.min} max={f.max} step={f.step}
                    value={f.value}
                    onChange={(e) => f.set(Number(e.target.value))}
                    className="mt-2.5 w-full accent-[#FF9900]"
                    style={{ accentColor: '#FF9900' }}
                  />
                  <div className="mt-1 text-[11px] text-white/40">{f.hint}</div>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl glass-strong p-6 md:p-8 relative overflow-hidden"
          >
            <div className="absolute -top-32 -right-24 h-64 w-64 rounded-full bg-[#FF9900]/20 blur-3xl" />
            <div className="relative">
              <div className="text-[12px] uppercase tracking-widest text-white/50">Projected in 8–12 months</div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-[52px] md:text-[68px] font-semibold tracking-tight text-gradient-orange leading-none tabular-nums">
                  ₹{projected.newRevenue}L
                </span>
                <span className="text-[16px] text-white/50">/ month</span>
              </div>
              <div className="mt-1 flex items-center gap-1.5 text-emerald-400 text-[13.5px]">
                <TrendingUp className="h-4 w-4" /> +{projected.revLift}% revenue lift
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3">
                {[
                  { k: 'New ACOS', v: `${projected.newAcos}%`, sub: `from ${acos}%` },
                  { k: 'ROAS', v: `${(100/projected.newAcos).toFixed(1)}x`, sub: `from ${(100/acos).toFixed(1)}x` },
                  { k: 'Monthly Profit', v: `₹${projected.newProfit}L`, sub: `from ₹${projected.oldProfit}L` },
                  { k: 'Extra Profit / mo', v: `₹${projected.profitLift}L`, sub: 'net uplift' },
                ].map((s) => (
                  <div key={s.k} className="rounded-2xl bg-white/[0.03] border border-white/10 p-4">
                    <div className="text-[11px] text-white/50 uppercase tracking-wider">{s.k}</div>
                    <div className="mt-1 text-[22px] font-semibold tabular-nums">{s.v}</div>
                    <div className="text-[11px] text-white/45 mt-0.5">{s.sub}</div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => openContact(`My current revenue is ₹${revenue}L/mo. I want to unlock the projected uplift.`)}
                className="mt-7 w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#FF9900] text-black px-5 py-3.5 font-semibold text-[14.5px] btn-magnetic hover:bg-[#ffad33]"
              >
                Claim my growth plan
                <ArrowRight className="h-4 w-4" />
              </button>
              <div className="mt-3 text-center text-[11px] text-white/40">Estimates based on 100+ client transformations · Not a guarantee.</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
