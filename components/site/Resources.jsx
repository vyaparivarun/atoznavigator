'use client';

import { motion } from 'framer-motion';
import { BookOpen, ArrowUpRight, Clock } from 'lucide-react';

const posts = [
  { cat: 'PPC', title: 'The 2025 Amazon PPC playbook that cut our client ACOS by 62%', read: '9 min', accent: 'from-[#FF9900] to-[#FF6A00]' },
  { cat: 'SEO', title: 'How semantic keyword clustering wins the A10 algorithm', read: '7 min', accent: 'from-purple-500 to-pink-500' },
  { cat: 'Strategy', title: 'Building a category-leading brand on Amazon India', read: '12 min', accent: 'from-sky-500 to-emerald-400' },
  { cat: 'DSP', title: 'When DSP starts to pay: the ₹1Cr threshold', read: '6 min', accent: 'from-emerald-400 to-teal-500' },
  { cat: 'International', title: 'Expanding from India to US: what actually works', read: '11 min', accent: 'from-orange-500 to-red-500' },
  { cat: 'Ops', title: 'Inventory forecasting that prevents ₹1Cr in lost sales', read: '8 min', accent: 'from-blue-500 to-indigo-500' },
];

export default function Resources() {
  return (
    <section id="resources" className="relative py-24 md:py-32 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-[12.5px] text-white/70">
              <BookOpen className="h-3.5 w-3.5 text-[#FF9900]" />
              Resources & insights
            </div>
            <h2 className="mt-5 text-[36px] md:text-[52px] leading-[1.02] font-semibold tracking-[-0.03em] max-w-2xl">
              Playbooks from the <span className="text-gradient-orange">Amazon frontline.</span>
            </h2>
          </div>
          <a href="#" className="inline-flex items-center gap-1.5 text-[13.5px] text-white/70 hover:text-white transition">
            All articles <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {posts.map((p, i) => (
            <motion.a
              key={p.title}
              href="#"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: (i % 3) * 0.08, duration: 0.6 }}
              whileHover={{ y: -6 }}
              className="group relative rounded-3xl glass overflow-hidden hover:border-white/15 transition"
            >
              <div className={`relative h-40 bg-gradient-to-br ${p.accent} overflow-hidden`}>
                <div className="absolute inset-0 grid-lines opacity-40" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-[64px] font-bold text-black/20 tracking-tight">{p.cat}</div>
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between text-[11px] text-white/50">
                  <span className="px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/10">{p.cat}</span>
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{p.read}</span>
                </div>
                <div className="mt-3 text-[16px] font-semibold leading-snug tracking-tight group-hover:text-[#FF9900] transition">{p.title}</div>
                <div className="mt-4 flex items-center justify-between text-[12.5px] text-white/50">
                  <span>Read insight</span>
                  <ArrowUpRight className="h-4 w-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FF9900] transition" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
