'use client';

import { useState } from 'react';
import { Sparkles, Twitter, Linkedin, Instagram, Youtube, ArrowRight, Check } from 'lucide-react';

const cols = [
  { title: 'Services', links: ['Amazon Account Management', 'Amazon PPC', 'Amazon SEO', 'Listing Optimization', 'DSP Advertising', 'International Expansion'] },
  { title: 'Company', links: ['About', 'Case Studies', 'Pricing', 'Careers', 'Press', 'Contact'] },
  { title: 'Resources', links: ['Blog', 'PPC Playbook', 'SEO Guide', 'Amazon Fee Calculator', 'ROI Calculator', 'Newsletter'] },
  { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Cookies', 'Data Processing', 'Refund Policy'] },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await fetch('/api/newsletter', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) });
    } catch {}
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="relative border-t border-white/5 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-[1.3fr_2fr] gap-12">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-[#FF9900] to-[#FF6A00] flex items-center justify-center shadow-[0_0_24px_rgba(255,153,0,0.4)]">
                <Sparkles className="h-4 w-4 text-black" strokeWidth={2.5} />
              </div>
              <span className="font-semibold tracking-tight text-[17px]">Ascend<span className="text-white/40 font-normal">/marketplace</span></span>
            </div>
            <p className="mt-4 text-[14px] text-white/55 leading-relaxed max-w-sm">
              A premium Amazon Marketplace Growth Agency helping ambitious brands dominate Amazon with data-driven systems.
            </p>

            <form onSubmit={submit} className="mt-6 max-w-sm">
              <div className="text-[13px] text-white/70 mb-2 font-medium">Get growth insights, weekly.</div>
              {!subscribed ? (
                <div className="flex gap-2 p-1.5 rounded-2xl glass">
                  <input
                    required type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@brand.com"
                    className="flex-1 bg-transparent px-3 py-2.5 text-[14px] placeholder:text-white/35 focus:outline-none"
                  />
                  <button type="submit" className="rounded-xl bg-[#FF9900] text-black px-4 py-2 font-semibold text-[13.5px] btn-magnetic hover:bg-[#ffad33] flex items-center gap-1.5">
                    Subscribe <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-[14px] text-emerald-400 rounded-2xl glass px-4 py-3">
                  <Check className="h-4 w-4" /> Subscribed. Check your inbox.
                </div>
              )}
              <div className="mt-2 text-[11px] text-white/40">One email a week. No spam. Unsubscribe anytime.</div>
            </form>

            <div className="mt-6 flex items-center gap-2">
              {[Twitter, Linkedin, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="h-9 w-9 rounded-lg glass flex items-center justify-center hover:bg-[#FF9900]/15 hover:border-[#FF9900]/30 transition">
                  <Icon className="h-4 w-4 text-white/70" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {cols.map((c) => (
              <div key={c.title}>
                <div className="text-[12px] uppercase tracking-widest text-white/45 font-medium">{c.title}</div>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-[13.5px] text-white/60 hover:text-white transition">{l}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-3 text-[12px] text-white/40">
          <div>© {new Date().getFullYear()} Ascend Marketplace · Amazon Growth, Engineered.</div>
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 pulse-glow" />
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  );
}
