'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Mail, Phone, Github, Download, Copy, Check, MapPin } from 'lucide-react';

export default function Contact() {
  const [copied, setCopied] = useState<'email' | 'phone' | null>(null);

  const copy = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32 px-6 lg:px-10">
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,43,214,0.08), transparent 60%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="section-label mb-4"
        >
          07 / Contact
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display font-bold text-4xl sm:text-5xl lg:text-7xl mb-4 max-w-4xl"
        >
          Let&rsquo;s <span className="text-neon-magenta text-glow-magenta">build</span>{' '}
          something
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-text-dim text-lg max-w-2xl mb-12"
        >
          Open to full-time roles, freelance projects, and collaborations. Drop a line —
          I respond fast.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
          {/* Email */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="panel p-6 border border-neon-cyan/30 hover:border-neon-cyan transition-colors group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-md bg-neon-cyan/10 border border-neon-cyan/40 flex items-center justify-center text-neon-cyan">
                <Mail size={20} />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-neon-cyan">
                CH/01 · Email
              </span>
            </div>
            <div className="font-mono text-sm text-text break-all mb-4">
              kevishakha@gmail.com
            </div>
            <div className="flex gap-2">
              <a
                href="mailto:kevishakha@gmail.com"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-neon-cyan/10 border border-neon-cyan/40 text-neon-cyan hover:bg-neon-cyan/20 transition-colors font-mono text-xs uppercase tracking-wider"
              >
                Send mail
              </a>
              <button
                onClick={() => copy('kevishakha@gmail.com', 'email')}
                className="px-3 py-2 rounded bg-bg-soft border border-text-dim/30 text-text-dim hover:text-neon-cyan hover:border-neon-cyan/50 transition-colors"
                aria-label="Copy email"
              >
                {copied === 'email' ? <Check size={14} className="text-neon-lime" /> : <Copy size={14} />}
              </button>
            </div>
          </motion.div>

          {/* Phone */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="panel p-6 border border-neon-magenta/30 hover:border-neon-magenta transition-colors group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-md bg-neon-magenta/10 border border-neon-magenta/40 flex items-center justify-center text-neon-magenta">
                <Phone size={20} />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-neon-magenta">
                CH/02 · Phone
              </span>
            </div>
            <div className="font-mono text-sm text-text mb-4">+91 81730 80266</div>
            <div className="flex gap-2">
              <a
                href="tel:+918173080266"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-neon-magenta/10 border border-neon-magenta/40 text-neon-magenta hover:bg-neon-magenta/20 transition-colors font-mono text-xs uppercase tracking-wider"
              >
                Call
              </a>
              <button
                onClick={() => copy('+918173080266', 'phone')}
                className="px-3 py-2 rounded bg-bg-soft border border-text-dim/30 text-text-dim hover:text-neon-magenta hover:border-neon-magenta/50 transition-colors"
                aria-label="Copy phone"
              >
                {copied === 'phone' ? <Check size={14} className="text-neon-lime" /> : <Copy size={14} />}
              </button>
            </div>
          </motion.div>
        </div>

        {/* GitHub + Location row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
          <motion.a
            href="https://github.com/Kevishakha"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="panel p-6 border border-text-dim/20 hover:border-neon-cyan transition-colors group flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-md bg-bg-soft border border-text-dim/20 flex items-center justify-center text-text group-hover:text-neon-cyan transition-colors">
              <Github size={20} />
            </div>
            <div className="flex-1">
              <div className="font-mono text-[10px] uppercase tracking-widest text-text-dim">
                CH/03 · GitHub
              </div>
              <div className="font-mono text-sm text-text">github.com/Kevishakha</div>
            </div>
          </motion.a>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="panel p-6 border border-text-dim/20 flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-md bg-bg-soft border border-text-dim/20 flex items-center justify-center text-neon-amber">
              <MapPin size={20} />
            </div>
            <div className="flex-1">
              <div className="font-mono text-[10px] uppercase tracking-widest text-text-dim">
                CH/04 · Location
              </div>
              <div className="font-mono text-sm text-text">Jhansi, UP · 284003 · India</div>
            </div>
          </motion.div>
        </div>

        {/* Resume CTA */}
        <motion.a
          href="/Vishakha-Ahirwar-Resume.pdf"
          download
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="panel p-6 border border-neon-lime/40 bg-neon-lime/5 hover:bg-neon-lime/10 hover:border-neon-lime hover:glow-lime transition-all group flex items-center justify-between"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-md bg-neon-lime/15 border border-neon-lime/40 flex items-center justify-center text-neon-lime">
              <Download size={24} />
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-neon-lime mb-1">
                CH/05 · Resume PDF
              </div>
              <div className="font-display font-semibold text-xl">
                Download Full Resume
              </div>
              <div className="text-text-dim text-sm font-mono">
                One-page PDF · Latest version
              </div>
            </div>
          </div>
          <span className="hidden sm:inline-flex items-center gap-2 px-5 py-3 rounded bg-neon-lime/10 border border-neon-lime/40 text-neon-lime font-mono text-xs uppercase tracking-wider group-hover:bg-neon-lime/20 transition-colors">
            <Download size={14} /> Get .pdf
          </span>
        </motion.a>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 pt-8 border-t border-text-dim/15 flex flex-col sm:flex-row justify-between gap-4 font-mono text-[11px] uppercase tracking-widest text-text-dim"
        >
          <span>© {new Date().getFullYear()} · Vishakha Ahirwar</span>
          <span className="text-neon-cyan">/// END_TRANSMISSION</span>
        </motion.div>
      </div>
    </section>
  );
}
