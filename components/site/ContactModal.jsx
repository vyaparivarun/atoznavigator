'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, MessageCircle, Sparkles, Check, Clock, ShieldCheck } from 'lucide-react';
import { PHONE_DISPLAY, telHref, whatsappHref } from '@/lib/contact';

export default function ContactModal() {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState('');

  useEffect(() => {
    const onOpen = (e) => {
      setReason(e.detail?.reason || '');
      setOpen(true);
    };
    window.addEventListener('open-contact', onOpen);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('open-contact', onOpen);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
            onClick={() => setOpen(false)}
          />

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-lg rounded-3xl glass-strong p-6 md:p-8 shadow-[0_40px_120px_-30px_rgba(255,153,0,0.35)]"
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 h-9 w-9 rounded-full glass flex items-center justify-center hover:bg-white/10 transition"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2 text-[12px] text-white/60">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 pulse-glow" />
              Available now · Avg. response &lt; 2 min
            </div>

            <h3 className="mt-3 text-[26px] md:text-[30px] font-semibold tracking-tight leading-tight">
              Let&apos;s scale your Amazon business.
            </h3>
            <p className="mt-2 text-[14.5px] text-white/60 leading-relaxed">
              {reason || 'Talk to an ex-Amazon growth strategist. Free 30-min audit, zero obligation.'}
            </p>

            <div className="mt-6 rounded-2xl bg-white/[0.03] border border-white/10 p-4 flex items-center justify-between">
              <div>
                <div className="text-[11.5px] text-white/50 uppercase tracking-wider">Direct line</div>
                <div className="mt-1 text-[22px] font-semibold tracking-tight text-gradient-orange">{PHONE_DISPLAY}</div>
              </div>
              <Sparkles className="h-6 w-6 text-[#FF9900]" />
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={telHref()}
                className="group flex items-center justify-center gap-2 rounded-2xl bg-[#FF9900] text-black px-4 py-3.5 font-semibold text-[14.5px] btn-magnetic hover:bg-[#ffad33]"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </a>
              <a
                href={whatsappHref(reason)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] text-black px-4 py-3.5 font-semibold text-[14.5px] btn-magnetic hover:bg-[#2ee373]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Us
              </a>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-2 text-[11.5px]">
              {[
                { icon: Check, t: 'Free audit' },
                { icon: Clock, t: 'Reply < 2 min' },
                { icon: ShieldCheck, t: 'NDA on request' },
              ].map(({ icon: Icon, t }) => (
                <div key={t} className="flex items-center gap-1.5 text-white/55 justify-center rounded-lg bg-white/[0.03] border border-white/5 py-2">
                  <Icon className="h-3.5 w-3.5 text-[#FF9900]" />
                  {t}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
