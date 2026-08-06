'use client';

import { motion } from 'framer-motion';
import { Phone, MessageCircle, Mail, MapPin, Clock } from 'lucide-react';
import { PHONE_DISPLAY, telHref, whatsappHref, openContact } from '@/lib/contact';

export default function ContactSection() {
  const items = [
    { icon: Phone, label: 'Call us', value: PHONE_DISPLAY, href: telHref() },
    { icon: MessageCircle, label: 'WhatsApp', value: 'Chat instantly', href: whatsappHref() },
    { icon: Mail, label: 'Email', value: 'hello@ascendmarketplace.com', href: 'mailto:hello@ascendmarketplace.com' },
    { icon: MapPin, label: 'HQ', value: 'Gurugram · Bengaluru · Dubai', href: null },
    { icon: Clock, label: 'Hours', value: 'Mon–Sat · 10am–8pm IST', href: null },
  ];
  return (
    <section id="contact" className="relative py-24 md:py-32 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-[12.5px] text-white/70">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 pulse-glow" /> Live · replies in &lt; 2 min
            </div>
            <h2 className="mt-5 text-[36px] md:text-[52px] leading-[1.02] font-semibold tracking-[-0.03em]">
              Talk to a real<br /><span className="text-gradient-orange">Amazon strategist.</span>
            </h2>
            <p className="mt-5 text-[16.5px] text-white/60 max-w-md leading-relaxed">
              No BDRs. No scripts. You get a senior operator on the first call.
            </p>
            <button
              onClick={() => openContact('I want to talk to a senior Amazon strategist.')}
              className="mt-7 inline-flex items-center gap-2 rounded-2xl bg-[#FF9900] text-black px-5 py-3.5 font-semibold text-[14.5px] btn-magnetic hover:bg-[#ffad33]"
            >
              <Phone className="h-4 w-4" />
              Open contact options
            </button>
          </div>

          <div className="space-y-3">
            {items.map((it, i) => {
              const Icon = it.icon;
              const Comp = it.href ? 'a' : 'div';
              return (
                <motion.div
                  key={it.label}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Comp
                    href={it.href || undefined}
                    target={it.href?.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl glass p-5 hover:border-white/15 transition group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-11 w-11 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center group-hover:bg-[#FF9900]/15 group-hover:border-[#FF9900]/30 transition">
                        <Icon className="h-5 w-5 text-[#FF9900]" />
                      </div>
                      <div>
                        <div className="text-[11.5px] text-white/45 uppercase tracking-wider">{it.label}</div>
                        <div className="mt-0.5 font-semibold text-[15.5px]">{it.value}</div>
                      </div>
                    </div>
                    {it.href && <span className="text-[12.5px] text-white/40 group-hover:text-[#FF9900] transition">Open →</span>}
                  </Comp>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
