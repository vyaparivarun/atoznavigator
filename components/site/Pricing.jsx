'use client';

import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import { openContact } from '@/lib/contact';

const plans = [
  {
    name: 'Launch',
    price: '₹85,000',
    unit: '/ month',
    tag: 'For new sellers < ₹20L/mo',
    features: [
      'Amazon account setup & audit',
      'Listing optimization (up to 20 SKUs)',
      'Basic PPC management',
      'Keyword research & SEO',
      'Bi-weekly reporting',
      'Email + chat support',
    ],
    cta: 'Start with Launch',
    highlight: false,
  },
  {
    name: 'Scale',
    price: '₹1,85,000',
    unit: '/ month',
    tag: 'For growing brands ₹20L–₹1Cr/mo',
    features: [
      'Everything in Launch',
      'Advanced PPC + DSP setup',
      'A+ Content & Brand Store design',
      'Full catalog management',
      'Weekly strategy calls',
      'Dedicated account manager',
      'Inventory & demand forecasting',
    ],
    cta: 'Choose Scale',
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    unit: 'ROI-linked',
    tag: 'For ₹1Cr+ / international brands',
    features: [
      'Everything in Scale',
      'DSP + programmatic advertising',
      'Global marketplace expansion',
      'Brand protection & IP defense',
      'Executive strategy quarterly',
      'Custom analytics dashboards',
      'Priority 24/7 team access',
    ],
    cta: 'Talk to sales',
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 md:py-32 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-[12.5px] text-white/70">
            <Sparkles className="h-3.5 w-3.5 text-[#FF9900]" />
            Transparent pricing
          </div>
          <h2 className="mt-5 text-[36px] md:text-[52px] leading-[1.02] font-semibold tracking-[-0.03em]">
            One plan, <span className="text-gradient-orange">every growth stage.</span>
          </h2>
          <p className="mt-4 text-[16.5px] text-white/60">
            No lock-ins. No hidden retainers. Cancel anytime after 90 days.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-5">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.7 }}
              whileHover={{ y: -6 }}
              className={`relative rounded-3xl p-7 md:p-8 transition-all ${
                p.highlight
                  ? 'bg-gradient-to-b from-[#FF9900]/[0.12] to-[#a855f7]/[0.08] border border-[#FF9900]/40 shadow-[0_30px_80px_-20px_rgba(255,153,0,0.4)]'
                  : 'glass hover:border-white/15'
              }`}
            >
              {p.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[11px] font-semibold px-3 py-1 rounded-full bg-[#FF9900] text-black">
                  MOST POPULAR
                </div>
              )}
              <div className="text-[11.5px] uppercase tracking-widest text-white/50">{p.name}</div>
              <div className="mt-3 flex items-baseline gap-2">
                <span className={`text-[42px] md:text-[52px] font-semibold tracking-tight leading-none ${p.highlight ? 'text-gradient-orange' : ''}`}>{p.price}</span>
                <span className="text-[14px] text-white/50">{p.unit}</span>
              </div>
              <div className="mt-2 text-[13px] text-white/55">{p.tag}</div>

              <ul className="mt-6 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[13.5px] text-white/75">
                    <div className={`mt-0.5 h-5 w-5 rounded-full flex items-center justify-center shrink-0 ${p.highlight ? 'bg-[#FF9900] text-black' : 'bg-white/10 text-[#FF9900]'}`}>
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </div>
                    {f}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => openContact(`I'm interested in the ${p.name} plan.`)}
                className={`mt-8 w-full inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3.5 font-semibold text-[14.5px] btn-magnetic ${
                  p.highlight ? 'bg-[#FF9900] text-black hover:bg-[#ffad33]' : 'bg-white/[0.06] text-white border border-white/10 hover:bg-white/10'
                }`}
              >
                {p.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
