'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Phone } from 'lucide-react';
import { telHref, whatsappHref, openContact } from '@/lib/contact';

export default function FloatingCTA() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <>
      {/* Mobile bottom CTA */}
      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            className="md:hidden fixed bottom-4 inset-x-4 z-40"
          >
            <button
              onClick={() => openContact()}
              className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#FF9900] text-black px-5 py-3.5 font-semibold text-[14.5px] shadow-[0_20px_60px_-10px_rgba(255,153,0,0.6)]"
            >
              <Phone className="h-4 w-4" />
              Book Free Growth Audit
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop floating WhatsApp */}
      <AnimatePresence>
        {show && (
          <motion.a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="hidden md:flex fixed bottom-6 right-6 z-40 h-14 w-14 rounded-full bg-[#25D366] items-center justify-center shadow-[0_20px_60px_-10px_rgba(37,211,102,0.7)] hover:scale-110 transition"
            aria-label="WhatsApp us"
          >
            <MessageCircle className="h-6 w-6 text-black" />
            <span className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-ping opacity-40" />
          </motion.a>
        )}
      </AnimatePresence>
    </>
  );
}
