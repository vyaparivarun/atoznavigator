'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, Sparkles, Phone, MessageCircle } from 'lucide-react';
import { telHref, whatsappHref, PHONE_DISPLAY } from '@/lib/contact';

export default function AuditCTA() {
  const [form, setForm] = useState({ name: '', brand: '', email: '', revenue: '₹10L–₹50L / mo' });
  const [submitted, setSubmitted] = useState(false);

  const handle = async (e) => {
    e.preventDefault();
    try {
      await fetch('/api/audit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    } catch {}
    setSubmitted(true);
  };

  return (
    <section id="audit" className="relative py-24 md:py-32 border-t border-white/5 overflow-hidden">
      <div className="absolute inset-0 mesh-bg opacity-70" />
      <div className="absolute inset-0 grid-lines" />

      <div className="container mx-auto px-6 relative">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-[12.5px] text-white/70">
              <Sparkles className="h-3.5 w-3.5 text-[#FF9900]" />
              Free · 30-minute audit · No obligation
            </div>
            <h2 className="mt-5 text-[38px] md:text-[62px] leading-[0.98] font-semibold tracking-[-0.03em]">
              Book your free<br /><span className="text-gradient-orange">Amazon growth audit.</span>
            </h2>
            <p className="mt-5 text-[16.5px] text-white/65 max-w-lg leading-relaxed">
              A senior ex-Amazon strategist will personally review your account and deliver a 3-slide growth blueprint within 48 hours.
            </p>

            <ul className="mt-8 space-y-3 max-w-md">
              {[
                'Full listing + PPC + brand audit',
                'Custom 3-slide growth blueprint',
                'Delivered by a senior strategist',
                'No sales pitch. Pure value.',
              ].map((f) => (
                <li key={f} className="flex items-center gap-3 text-[14.5px] text-white/80">
                  <div className="h-5 w-5 rounded-full bg-[#FF9900] text-black flex items-center justify-center shrink-0">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </div>
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href={telHref()} className="inline-flex items-center gap-2 rounded-2xl glass px-4 py-3 text-[13.5px] hover:bg-white/10 transition">
                <Phone className="h-4 w-4 text-[#FF9900]" /> {PHONE_DISPLAY}
              </a>
              <a href={whatsappHref('Hi Ascend, book me a free Amazon audit.')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-2xl glass px-4 py-3 text-[13.5px] hover:bg-white/10 transition">
                <MessageCircle className="h-4 w-4 text-[#25D366]" /> WhatsApp
              </a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl glass-strong p-6 md:p-8 shadow-[0_40px_100px_-30px_rgba(255,153,0,0.35)]"
          >
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  onSubmit={handle}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4"
                >
                  <div className="text-[13px] text-white/50">Get your audit →</div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input
                      required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3.5 text-[14.5px] placeholder:text-white/35 focus:outline-none focus:border-[#FF9900]/60 focus:bg-white/[0.06] transition"
                    />
                    <input
                      required value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })}
                      placeholder="Brand / company"
                      className="rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3.5 text-[14.5px] placeholder:text-white/35 focus:outline-none focus:border-[#FF9900]/60 focus:bg-white/[0.06] transition"
                    />
                  </div>
                  <input
                    required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="Work email"
                    className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3.5 text-[14.5px] placeholder:text-white/35 focus:outline-none focus:border-[#FF9900]/60 focus:bg-white/[0.06] transition"
                  />
                  <select
                    value={form.revenue} onChange={(e) => setForm({ ...form, revenue: e.target.value })}
                    className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3.5 text-[14.5px] focus:outline-none focus:border-[#FF9900]/60"
                  >
                    {['< ₹10L / mo','₹10L–₹50L / mo','₹50L–₹1Cr / mo','₹1Cr+ / mo'].map((o) => <option key={o} value={o} className="bg-[#111]">{o}</option>)}
                  </select>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#FF9900] text-black px-5 py-4 font-semibold text-[15px] btn-magnetic hover:bg-[#ffad33]"
                  >
                    Claim my free audit
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <div className="text-[11px] text-white/40 text-center">By submitting, you agree to be contacted about your audit.</div>
                </motion.form>
              ) : (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6"
                >
                  <div className="mx-auto h-14 w-14 rounded-full bg-[#FF9900] text-black flex items-center justify-center">
                    <Check className="h-7 w-7" strokeWidth={3} />
                  </div>
                  <div className="mt-5 text-[22px] font-semibold tracking-tight">You&apos;re in, {form.name?.split(' ')[0] || 'friend'}.</div>
                  <p className="mt-2 text-[14.5px] text-white/60">A strategist will email you within 24 hours.<br />Want it faster? Call or WhatsApp us now.</p>
                  <div className="mt-5 flex flex-col sm:flex-row gap-2">
                    <a href={telHref()} className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#FF9900] text-black px-4 py-3 font-semibold text-[13.5px] btn-magnetic hover:bg-[#ffad33]">
                      <Phone className="h-4 w-4" /> Call now
                    </a>
                    <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] text-black px-4 py-3 font-semibold text-[13.5px] btn-magnetic hover:bg-[#2ee373]">
                      <MessageCircle className="h-4 w-4" /> WhatsApp
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
