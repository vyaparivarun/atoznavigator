'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useMotionValue, useSpring, useInView, AnimatePresence } from 'framer-motion';
import {
  ArrowRight, ArrowUpRight, Sparkles, TrendingUp, BarChart3, Target, Search,
  FileText, Rocket, Layers, Store, Radio, Megaphone, Boxes, KeyRound, MessageSquare,
  ShieldCheck, ClipboardList, Globe2, Check, Play, ChevronRight, Star, Zap, LineChart,
} from 'lucide-react';

import ContactModal from '@/components/site/ContactModal';
import CaseStudies from '@/components/site/CaseStudies';
import ROICalculator from '@/components/site/ROICalculator';
import LiveDashboard from '@/components/site/LiveDashboard';
import Pricing from '@/components/site/Pricing';
import Resources from '@/components/site/Resources';
import About from '@/components/site/About';
import AuditCTA from '@/components/site/AuditCTA';
import ContactSection from '@/components/site/ContactSection';
import Footer from '@/components/site/Footer';
import FloatingCTA from '@/components/site/FloatingCTA';
import { openContact } from '@/lib/contact';

/* ---------- Animated Counter ---------- */
function Counter({ to, prefix = '', suffix = '', decimals = 0, duration = 2 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / (duration * 1000));
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(to * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);
  return (
    <span ref={ref}>
      {prefix}
      {val.toLocaleString('en-IN', { maximumFractionDigits: decimals, minimumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

/* ---------- Cursor spotlight ---------- */
function CursorSpotlight() {
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  useEffect(() => {
    const handler = (e) => { x.set(e.clientX); y.set(e.clientY); };
    window.addEventListener('mousemove', handler);
    return () => window.removeEventListener('mousemove', handler);
  }, [x, y]);
  const sx = useSpring(x, { stiffness: 200, damping: 30 });
  const sy = useSpring(y, { stiffness: 200, damping: 30 });
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[1] hidden md:block"
      style={{ background: 'radial-gradient(280px circle at var(--mx) var(--my), rgba(255,153,0,0.10), transparent 60%)' }}
      ref={(el) => {
        if (!el) return;
        sx.on('change', (v) => el.style.setProperty('--mx', v + 'px'));
        sy.on('change', (v) => el.style.setProperty('--my', v + 'px'));
      }}
    />
  );
}

/* ---------- Scroll progress ---------- */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.2 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#FF9900] via-[#FFB84D] to-[#a855f7] z-[60]"
    />
  );
}

/* ---------- Particles ---------- */
function Particles() {
  const dots = Array.from({ length: 24 });
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden pointer-events-none">
      {dots.map((_, i) => {
        const size = 2 + (i % 4);
        const left = (i * 37) % 100;
        const top = (i * 53) % 100;
        const delay = (i % 8) * 0.4;
        return (
          <span
            key={i}
            className="absolute rounded-full bg-white/50 pulse-glow"
            style={{
              width: size, height: size, left: `${left}%`, top: `${top}%`,
              boxShadow: '0 0 12px rgba(255,255,255,0.5)',
              animationDelay: `${delay}s`,
            }}
          />
        );
      })}
    </div>
  );
}

/* ---------- Navigation ---------- */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const links = [
    { label: 'Services', href: '#services' },
    { label: 'Case Studies', href: '#case-studies' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Resources', href: '#resources' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];
  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? 'py-3' : 'py-5'}`}
    >
      <div className="container mx-auto px-6">
        <div className={`flex items-center justify-between rounded-2xl px-4 md:px-6 py-3 transition-all duration-500 ${
          scrolled ? 'glass-strong shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]' : 'glass'
        }`}>
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="relative h-8 w-8 rounded-lg bg-gradient-to-br from-[#FF9900] to-[#FF6A00] flex items-center justify-center shadow-[0_0_24px_rgba(255,153,0,0.45)]">
              <Sparkles className="h-4 w-4 text-black" strokeWidth={2.5} />
              <div className="absolute inset-0 rounded-lg ring-1 ring-white/20" />
            </div>
            <span className="font-semibold tracking-tight text-[15px]">Ascend<span className="text-white/40 font-normal">/marketplace</span></span>
          </a>
          <nav className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <a key={l.label} href={l.href} className="px-3.5 py-2 text-[13.5px] text-white/70 hover:text-white transition-colors rounded-lg hover:bg-white/5">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button
              onClick={() => openContact('Book a strategy call with a senior Amazon strategist.')}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-[#FF9900] text-black text-[13.5px] font-semibold px-4 py-2.5 btn-magnetic hover:bg-[#ffad33]"
            >
              Book Strategy Call
              <ArrowRight className="h-4 w-4" />
            </button>
            <button onClick={() => setOpen(!open)} className="lg:hidden h-9 w-9 rounded-lg glass flex items-center justify-center" aria-label="Menu">
              <div className="space-y-1">
                <span className="block h-[1.5px] w-4 bg-white" />
                <span className="block h-[1.5px] w-4 bg-white" />
              </div>
            </button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="lg:hidden mt-2 glass-strong rounded-2xl p-2"
            >
              {links.map((l) => (
                <a key={l.label} onClick={() => setOpen(false)} href={l.href} className="block px-4 py-3 text-sm text-white/80 hover:bg-white/5 rounded-lg">
                  {l.label}
                </a>
              ))}
              <button
                onClick={() => { setOpen(false); openContact(); }}
                className="mt-1 w-full text-left px-4 py-3 rounded-lg bg-[#FF9900] text-black font-semibold text-sm"
              >
                Book Strategy Call
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}

/* ---------- Dashboard mockup ---------- */
function DashboardMock() {
  return (
    <div className="relative w-full">
      <motion.div
        initial={{ opacity: 0, x: -30, y: 20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 0.9, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -left-4 md:-left-10 top-16 z-20 floaty"
      >
        <div className="glass-strong rounded-2xl px-4 py-3.5 min-w-[180px] shadow-[0_20px_60px_-20px_rgba(255,153,0,0.35)]">
          <div className="flex items-center gap-2 text-xs text-white/60">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-400 pulse-glow" />
            ROAS · Live
          </div>
          <div className="mt-1 text-2xl font-semibold tracking-tight">
            <Counter to={6.8} decimals={1} suffix="x" />
          </div>
          <div className="mt-0.5 text-[11px] text-emerald-400 flex items-center gap-1">
            <TrendingUp className="h-3 w-3" /> +142% vs last mo.
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30, y: -20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 1.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -right-3 md:-right-8 top-6 z-20 floaty-slow"
      >
        <div className="glass-strong rounded-2xl px-4 py-3.5 min-w-[190px]">
          <div className="text-xs text-white/60">Organic Rank · &quot;wireless earbuds&quot;</div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-semibold">#<Counter to={3} /></span>
            <span className="text-[11px] text-emerald-400">↑ 47</span>
          </div>
          <div className="mt-2 h-1.5 rounded-full bg-white/10 overflow-hidden">
            <motion.div initial={{ width: 0 }} animate={{ width: '92%' }} transition={{ delay: 1.3, duration: 1.2 }} className="h-full bg-gradient-to-r from-[#FF9900] to-[#a855f7]" />
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        className="absolute -bottom-6 -right-2 md:-right-6 z-20 floaty"
      >
        <div className="glass-strong rounded-2xl px-4 py-3.5 min-w-[170px]">
          <div className="text-xs text-white/60">TACOS</div>
          <div className="mt-1 text-2xl font-semibold"><Counter to={8.4} decimals={1} suffix="%" /></div>
          <div className="mt-1.5 flex items-end gap-1 h-6">
            {[40, 65, 50, 70, 55, 80, 62].map((h, i) => (
              <motion.div key={i} initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ delay: 1.4 + i * 0.05, duration: 0.5 }} className="w-1.5 rounded-sm bg-gradient-to-t from-[#FF9900] to-[#FFB84D]" />
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-[24px] glass-strong p-4 md:p-5 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.8),0_0_0_1px_rgba(255,255,255,0.06)]"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>
          <div className="text-[10.5px] text-white/40 tracking-wide font-mono">seller.amazon.in · Ascend Console</div>
          <div className="text-[10.5px] text-emerald-400 flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400 pulse-glow" />Live</div>
        </div>

        <div className="grid grid-cols-4 gap-3">
          {[
            { label: 'Revenue', value: '₹4.82Cr', trend: '+38%', color: 'text-[#FF9900]' },
            { label: 'Orders', value: '18,204', trend: '+22%', color: 'text-emerald-400' },
            { label: 'ACOS', value: '11.3%', trend: '-6.2%', color: 'text-sky-400' },
            { label: 'CVR', value: '19.8%', trend: '+4.1%', color: 'text-purple-400' },
          ].map((k, i) => (
            <motion.div
              key={k.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + i * 0.08 }}
              className="rounded-xl bg-white/[0.03] border border-white/5 p-3"
            >
              <div className="text-[10px] text-white/50 uppercase tracking-wider">{k.label}</div>
              <div className="mt-1 text-lg md:text-xl font-semibold tracking-tight">{k.value}</div>
              <div className={`text-[10.5px] mt-0.5 ${k.color}`}>{k.trend}</div>
            </motion.div>
          ))}
        </div>

        <div className="mt-4 rounded-xl bg-white/[0.02] border border-white/5 p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-white/50">Revenue · Last 90 Days</div>
              <div className="text-xl font-semibold mt-0.5">₹<Counter to={4.82} decimals={2} /> Cr</div>
            </div>
            <div className="flex items-center gap-1.5">
              {['7D', '30D', '90D', 'YTD'].map((t, i) => (
                <span key={t} className={`text-[10.5px] px-2 py-1 rounded-md ${i === 2 ? 'bg-[#FF9900] text-black font-semibold' : 'text-white/50 bg-white/5'}`}>{t}</span>
              ))}
            </div>
          </div>
          <svg viewBox="0 0 500 140" className="w-full h-32 mt-3">
            <defs>
              <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FF9900" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#FF9900" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="g2" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#FF9900" />
              </linearGradient>
            </defs>
            {[30, 60, 90, 120].map((y) => (
              <line key={y} x1="0" x2="500" y1={y} y2={y} stroke="rgba(255,255,255,0.05)" />
            ))}
            <path
              d="M0,110 C40,100 70,95 100,88 C140,78 170,92 210,75 C240,63 275,68 305,52 C340,34 370,40 400,30 C430,22 465,18 500,10 L500,140 L0,140 Z"
              fill="url(#g1)"
            />
            <path
              d="M0,110 C40,100 70,95 100,88 C140,78 170,92 210,75 C240,63 275,68 305,52 C340,34 370,40 400,30 C430,22 465,18 500,10"
              fill="none"
              stroke="url(#g2)"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="draw-line"
            />
            {[[100,88],[210,75],[305,52],[400,30],[500,10]].map(([cx,cy], i) => (
              <motion.circle key={i} cx={cx} cy={cy} r="3.5" fill="#FF9900"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2 + i * 0.15 }}
              />
            ))}
          </svg>
          <div className="flex items-center justify-between text-[10px] text-white/40 mt-1">
            {['Apr 1', 'Apr 22', 'May 13', 'Jun 3', 'Today'].map((d) => <span key={d}>{d}</span>)}
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-white/[0.02] border border-white/5 p-3">
            <div className="text-[11px] text-white/50 mb-2">Top Keywords</div>
            {[
              { k: 'wireless earbuds', r: '#3', up: true },
              { k: 'noise cancelling', r: '#7', up: true },
              { k: 'gaming headset', r: '#12', up: false },
            ].map((k) => (
              <div key={k.k} className="flex items-center justify-between py-1 text-[11.5px]">
                <span className="text-white/80 truncate">{k.k}</span>
                <span className={`font-medium ${k.up ? 'text-emerald-400' : 'text-sky-400'}`}>{k.r}</span>
              </div>
            ))}
          </div>
          <div className="rounded-xl bg-white/[0.02] border border-white/5 p-3">
            <div className="text-[11px] text-white/50 mb-2">PPC Campaigns</div>
            {[
              { k: 'SP · Auto', v: 82 },
              { k: 'SB · Brand', v: 64 },
              { k: 'SD · Retarget', v: 48 },
            ].map((c) => (
              <div key={c.k} className="py-1">
                <div className="flex justify-between text-[11px] text-white/70">
                  <span>{c.k}</span><span>{c.v}%</span>
                </div>
                <div className="h-1 rounded-full bg-white/10 overflow-hidden mt-1">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${c.v}%` }} transition={{ delay: 1.5, duration: 1 }} className="h-full bg-gradient-to-r from-[#FF9900] to-[#a855f7]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="absolute -inset-8 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(255,153,0,0.20),transparent_60%)] blur-2xl" />
    </div>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section className="relative pt-36 md:pt-44 pb-24 md:pb-32 overflow-hidden">
      <div className="absolute inset-0 mesh-bg" />
      <div className="absolute inset-0 grid-lines" />
      <div className="absolute inset-0 noise opacity-[0.35] mix-blend-overlay" />
      <Particles />

      <div className="container mx-auto px-6 relative">
        <div className="grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-10 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-[12.5px]"
            >
              <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-400 pulse-glow" />
              <span className="text-white/80">Amazon SPN Certified · ₹100 Cr+ managed</span>
              <ChevronRight className="h-3.5 w-3.5 text-white/40" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 0.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-[34px] sm:text-[44px] md:text-[58px] lg:text-[72px] leading-[0.98] font-semibold tracking-[-0.035em]"
            >
              Scale your Amazon<br />
              business with{' '}
              <span className="text-gradient-orange">ex-Amazon</span><br />
              experts.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.8 }}
              className="mt-6 md:mt-7 max-w-xl text-[17px] md:text-[19px] leading-relaxed text-white/65"
            >
              We help ambitious brands dominate Amazon with advanced PPC, Listing Optimization,
              SEO, Brand Strategy, DSP and end-to-end Marketplace Growth Systems.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-8 md:mt-9 flex flex-wrap items-center gap-3"
            >
              <button
                onClick={() => openContact('I want a free Amazon growth audit.')}
                className="group inline-flex items-center gap-2 rounded-2xl bg-[#FF9900] text-black px-5 py-3.5 font-semibold text-[14.5px] btn-magnetic hover:bg-[#ffad33]"
              >
                Book Free Growth Audit
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              <a href="#case-studies" className="inline-flex items-center gap-2 rounded-2xl glass px-5 py-3.5 font-medium text-[14.5px] hover:bg-white/[0.08] transition">
                <Play className="h-4 w-4 text-[#FF9900]" />
                View Success Stories
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="mt-10 flex items-center gap-6 text-[12.5px] text-white/45"
            >
              <div className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-[#FF9900]" />No lock-in contracts</div>
              <div className="flex items-center gap-2"><Check className="h-3.5 w-3.5 text-[#FF9900]" />ROI-linked pricing</div>
              <div className="hidden sm:flex items-center gap-2"><Check className="h-3.5 w-3.5 text-[#FF9900]" />Certified team</div>
            </motion.div>
          </div>

          <div className="relative lg:pl-6 mt-4 lg:mt-0">
            <DashboardMock />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Trust bar ---------- */
function Trust() {
  const stats = [
    { label: 'Brands Scaled', value: 120, suffix: '+' },
    { label: 'Managed Revenue', value: 100, prefix: '₹', suffix: ' Cr+' },
    { label: 'Years on Amazon', value: 5, suffix: '+' },
    { label: 'Avg. ROAS Lift', value: 3.4, decimals: 1, suffix: 'x' },
  ];
  const badges = ['Amazon SPN', 'Amazon Ads Verified', 'Amazon Certified', 'Meta Partner', 'Google Premier', 'Shopify Plus'];
  return (
    <section className="relative py-16 md:py-24 border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <p className="text-[11.5px] tracking-[0.22em] text-white/40 uppercase">Trusted by growing brands & backed by</p>
        </div>

        <div className="relative mt-8 overflow-hidden" style={{ maskImage: 'linear-gradient(90deg, transparent, black 15%, black 85%, transparent)' }}>
          <motion.div
            className="flex gap-8 whitespace-nowrap"
            animate={{ x: [0, -600] }}
            transition={{ duration: 24, ease: 'linear', repeat: Infinity }}
          >
            {[...badges, ...badges, ...badges].map((b, i) => (
              <div key={i} className="flex items-center gap-2.5 text-white/40 hover:text-white/80 transition text-[15px] font-medium">
                <ShieldCheck className="h-4 w-4" />
                {b}
              </div>
            ))}
          </motion.div>
        </div>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-px rounded-3xl overflow-hidden glass">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              className="bg-[#0d0d10] p-6 md:p-8 text-center relative"
            >
              <div className="text-[36px] md:text-[52px] font-semibold tracking-tight text-gradient-orange leading-none">
                <Counter to={s.value} decimals={s.decimals || 0} prefix={s.prefix} suffix={s.suffix} />
              </div>
              <div className="mt-2 text-[13px] text-white/55">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Services ---------- */
function Services() {
  const services = [
    { icon: BarChart3, title: 'Amazon Account Management', desc: 'End-to-end operations, from cataloging to compliance.' },
    { icon: Target, title: 'Amazon PPC', desc: 'Data-driven Sponsored Ads engineered for profit.' },
    { icon: Search, title: 'Amazon SEO', desc: 'Semantic keyword strategy that wins the buy box.' },
    { icon: FileText, title: 'Listing Optimization', desc: 'Conversion-obsessed copy, images and A+ content.' },
    { icon: Rocket, title: 'Product Launch', desc: 'Zero-to-bestseller launch playbooks that actually work.' },
    { icon: Layers, title: 'A+ Content', desc: 'Premium Enhanced Brand Content and A+ Modules.' },
    { icon: Store, title: 'Brand Store Design', desc: 'Immersive storefronts that convert like landing pages.' },
    { icon: Radio, title: 'DSP Advertising', desc: 'Programmatic full-funnel demand generation.' },
    { icon: Megaphone, title: 'Amazon Posts', desc: 'Social-style content native to Amazon.' },
    { icon: Zap, title: 'Demand Generation', desc: 'Off-Amazon traffic that lifts organic rank.' },
    { icon: Boxes, title: 'Inventory Planning', desc: 'AI-forecasted stock to prevent lost sales.' },
    { icon: KeyRound, title: 'Keyword Research', desc: 'Deep search-term intelligence and gap analysis.' },
    { icon: MessageSquare, title: 'Review Strategy', desc: 'Compliant, systematic review generation.' },
    { icon: ShieldCheck, title: 'Account Health', desc: 'Suspension defense and IP protection.' },
    { icon: ClipboardList, title: 'Catalog Management', desc: 'Variations, flat files, and parentage — flawlessly.' },
    { icon: Globe2, title: 'International Expansion', desc: 'Scale to US, UAE, EU and beyond.' },
  ];
  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-[12.5px] text-white/70"
          >
            <LineChart className="h-3.5 w-3.5 text-[#FF9900]" />
            Full-stack Amazon capability
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-5 text-[36px] md:text-[52px] leading-[1.02] font-semibold tracking-[-0.03em]"
          >
            One partner.<br />
            <span className="text-white/50">Every lever that moves the needle.</span>
          </motion.h2>
          <p className="mt-5 text-[16.5px] md:text-[18px] text-white/60 max-w-xl leading-relaxed">
            Sixteen deep specialisations — one integrated growth system tuned to your P&amp;L.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.button
                type="button"
                key={s.title}
                onClick={() => openContact(`Tell me more about your ${s.title} service.`)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: (i % 8) * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                onMouseMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
                  e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
                }}
                className="card-shine group relative rounded-2xl glass p-5 hover:border-white/15 transition-all duration-300 text-left"
              >
                <div className="flex items-start justify-between">
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-white/10 to-white/[0.02] border border-white/10 flex items-center justify-center group-hover:from-[#FF9900]/25 group-hover:to-[#FF6A00]/5 transition">
                    <Icon className="h-5 w-5 text-[#FF9900] group-hover:scale-110 transition" strokeWidth={1.75} />
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-white/25 group-hover:text-[#FF9900] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition" />
                </div>
                <div className="mt-5 font-semibold text-[15.5px] tracking-tight">{s.title}</div>
                <div className="mt-1.5 text-[13.5px] text-white/50 leading-relaxed">{s.desc}</div>
                <div className="absolute inset-x-4 -bottom-px h-px bg-gradient-to-r from-transparent via-[#FF9900]/60 to-transparent opacity-0 group-hover:opacity-100 transition" />
              </motion.button>
            );
          })}
        </div>

        <div className="mt-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 rounded-3xl glass-strong p-6 md:p-8">
          <div>
            <div className="flex items-center gap-1">
              {[0,1,2,3,4].map(i => <Star key={i} className="h-4 w-4 fill-[#FF9900] text-[#FF9900]" />)}
              <span className="ml-2 text-[13px] text-white/60">4.9/5 from 80+ founder reviews</span>
            </div>
            <div className="mt-2 text-[20px] md:text-[24px] font-semibold tracking-tight max-w-xl">
              Ready to see what your Amazon account is really capable of?
            </div>
          </div>
          <button
            onClick={() => openContact('I want a free Amazon growth audit.')}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#FF9900] text-black px-5 py-3.5 font-semibold text-[14.5px] btn-magnetic hover:bg-[#ffad33] shrink-0"
          >
            Book Free Growth Audit
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

/* ---------- App ---------- */
function App() {
  return (
    <main className="relative min-h-screen">
      <ScrollProgress />
      <CursorSpotlight />
      <Nav />
      <Hero />
      <Trust />
      <Services />
      <CaseStudies />
      <ROICalculator />
      <LiveDashboard />
      <Pricing />
      <Resources />
      <About />
      <AuditCTA />
      <ContactSection />
      <Footer />

      <ContactModal />
      <FloatingCTA />
    </main>
  );
}

export default App;
