'use client';

import { motion } from 'framer-motion';
import { Users, Award, Rocket, Heart } from 'lucide-react';

const team = [
  { name: 'Aditya Menon', role: 'Founder & CEO', bio: 'Ex-Amazon India Category Leader. 12 years scaling brands.', initials: 'AM', accent: 'from-[#FF9900] to-[#FF6A00]' },
  { name: 'Priya Sharma', role: 'Head of PPC & DSP', bio: '₹80Cr+ in ad spend managed across 4 marketplaces.', initials: 'PS', accent: 'from-purple-500 to-pink-500' },
  { name: 'Rahul Verma', role: 'Head of Strategy', bio: 'Former Nykaa growth. Built 20+ 8-figure brands.', initials: 'RV', accent: 'from-sky-500 to-emerald-400' },
  { name: 'Ananya Rao', role: 'Creative Director', bio: 'Cannes Lion winner. Ex-Ogilvy digital.', initials: 'AR', accent: 'from-pink-500 to-orange-500' },
  { name: 'Vikram Iyer', role: 'Head of Ops', bio: 'Supply chain expert. ₹200Cr GMV managed.', initials: 'VI', accent: 'from-emerald-400 to-teal-500' },
  { name: 'Neha Kapoor', role: 'Head of Analytics', bio: 'Data scientist. Built forecasting systems for 100+ brands.', initials: 'NK', accent: 'from-blue-500 to-indigo-500' },
];

const values = [
  { icon: Award, title: 'Ex-Amazon DNA', desc: 'We built Amazon India before we built agencies. Insider knowledge is our unfair advantage.' },
  { icon: Rocket, title: 'ROI-obsessed', desc: 'We measure success in your P&L, not vanity metrics. Every rupee tracked, every decision defended.' },
  { icon: Heart, title: 'Founder-first', desc: 'We think like your co-founder, not your vendor. Long-term brand, not short-term win.' },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-[12.5px] text-white/70">
              <Users className="h-3.5 w-3.5 text-[#FF9900]" />
              About Ascend
            </div>
            <h2 className="mt-5 text-[36px] md:text-[52px] leading-[1.02] font-semibold tracking-[-0.03em]">
              Built by the operators who <span className="text-gradient-orange">built Amazon.</span>
            </h2>
            <p className="mt-6 text-[16.5px] text-white/65 leading-relaxed">
              Ascend was founded in 2020 by ex-Amazon India leaders who had watched brands burn crores chasing the wrong metrics. We started with 3 clients. Today we&apos;re a 40-person team managing ₹100Cr+ across 120+ brands — including 8 of the top 100 sellers on Amazon India.
            </p>
          </div>

          <div className="space-y-4">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4 rounded-2xl glass p-5"
                >
                  <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-[#FF9900]/25 to-[#FF6A00]/5 border border-[#FF9900]/30 flex items-center justify-center shrink-0">
                    <Icon className="h-5 w-5 text-[#FF9900]" />
                  </div>
                  <div>
                    <div className="font-semibold text-[15.5px]">{v.title}</div>
                    <div className="mt-1 text-[13.5px] text-white/60 leading-relaxed">{v.desc}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="mt-20">
          <div className="text-[11.5px] uppercase tracking-[0.22em] text-white/45">The team</div>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {team.map((m, i) => (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -6 }}
                className="group"
              >
                <div className={`relative aspect-square rounded-2xl bg-gradient-to-br ${m.accent} overflow-hidden`}>
                  <div className="absolute inset-0 grid-lines opacity-30" />
                  <div className="absolute inset-0 flex items-center justify-center text-[42px] font-bold text-black/30 tracking-tight">
                    {m.initials}
                  </div>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition flex items-end p-4">
                    <div className="text-[11px] text-white opacity-0 group-hover:opacity-100 transition leading-relaxed">{m.bio}</div>
                  </div>
                </div>
                <div className="mt-3 font-semibold text-[14.5px]">{m.name}</div>
                <div className="text-[12.5px] text-white/50">{m.role}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
