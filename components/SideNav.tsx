'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';

const NAV = [
  { id: 'about', label: '01 / About' },
  { id: 'expertise', label: '02 / Expertise' },
  { id: 'experience', label: '03 / Experience' },
  { id: 'projects', label: '04 / Projects' },
  { id: 'skills', label: '05 / Skills' },
  { id: 'certs', label: '06 / Certs' },
  { id: 'contact', label: '07 / Contact' },
];

export default function SideNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-bg/80 backdrop-blur-lg border-b border-text-dim/15' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2 font-mono text-sm">
            <span className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
            <span className="text-neon-cyan">VA</span>
            <span className="text-text-dim/60 hidden sm:inline">/ portfolio.dev</span>
          </a>

          {/* Desktop */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className="px-3 py-2 font-mono text-[11px] uppercase tracking-widest text-text-dim hover:text-neon-cyan transition-colors"
              >
                {n.label}
              </a>
            ))}
            <a
              href="/Vishakha-Ahirwar-Resume.pdf"
              download
              className="ml-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-neon-lime/50 text-neon-lime font-mono text-[11px] uppercase tracking-widest hover:bg-neon-lime/10 transition-colors"
            >
              <Download size={12} /> CV
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 text-text"
            aria-label="Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-16 inset-x-0 z-40 lg:hidden bg-bg/95 backdrop-blur-lg border-b border-text-dim/20"
          >
            <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-1">
              {NAV.map((n) => (
                <a
                  key={n.id}
                  href={`#${n.id}`}
                  onClick={() => setOpen(false)}
                  className="px-4 py-3 font-mono text-sm uppercase tracking-widest text-text-dim hover:text-neon-cyan hover:bg-bg-card rounded transition-colors"
                >
                  {n.label}
                </a>
              ))}
              <a
                href="/Vishakha-Ahirwar-Resume.pdf"
                download
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center gap-2 px-4 py-3 rounded bg-neon-lime/10 border border-neon-lime/50 text-neon-lime font-mono text-sm uppercase tracking-widest"
              >
                <Download size={14} /> Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
