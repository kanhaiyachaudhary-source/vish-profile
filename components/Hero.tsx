'use client';

import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import { ArrowRight, Mail, Download } from 'lucide-react';

const CodeCube3D = dynamic(() => import('./CodeCube'), { ssr: false });

const TECH_MARQUEE = [
  'React.js', 'Next.js', 'Node.js', 'Express', 'MongoDB', 'Tailwind',
  'TypeScript', 'JavaScript', 'Solidity', 'Web3.js', 'Ethers.js',
  'Truffle', 'Hardhat', 'Redux', 'Python', 'Java', 'SQL', 'Git',
];

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-24 pb-12 overflow-hidden">
      {/* Backgrounds */}
      <div className="absolute inset-0 bg-grid opacity-50 pointer-events-none" />
      <div className="absolute inset-0 noise pointer-events-none" />

      {/* Radial glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(0,240,255,0.12), transparent 60%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        {/* Status bar */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center gap-3 mb-8 font-mono text-[11px] uppercase tracking-widest text-text-dim"
        >
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-neon-lime animate-pulse" />
            <span className="text-neon-lime">Open to Work</span>
          </span>
          <span className="text-text-dim/40">/</span>
          <span>Delhi · India</span>
          <span className="text-text-dim/40">/</span>
          <span>Available · IST</span>
          <span className="text-text-dim/40">/</span>
          <span>SYS-ID · VA-284003</span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left — text */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="section-label mb-6"
            >
              00 / Initialize
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[0.95] tracking-tight"
            >
              <span className="block text-glow-cyan">Vishakha</span>
              <span className="block text-neon-magenta text-glow-magenta">Ahirwar</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-6 panel p-5 sm:p-6 corner-brackets"
            >
              <div className="font-mono text-xs text-text-dim mb-3 flex items-center gap-2">
                <span className="text-neon-lime">~/vishakha</span>
                <span className="text-text-dim/50">$</span>
                <span className="text-neon-cyan">whoami</span>
              </div>
              <p className="font-mono text-sm sm:text-base leading-relaxed">
                <span className="text-neon-cyan">{'>'}</span>{' '}
                <span className="text-text">Full-stack developer</span>{' '}
                <span className="text-text-dim">building responsive, dynamic web experiences with</span>{' '}
                <span className="text-neon-magenta">MERN</span>
                <span className="text-text-dim">,</span>{' '}
                <span className="text-neon-lime">Next.js</span>
                <span className="text-text-dim">, and</span>{' '}
                <span className="text-neon-amber">blockchain</span>
                <span className="text-text-dim">. Currently exploring the edges of</span>{' '}
                <span className="text-neon-cyan">decentralized systems</span>{' '}
                <span className="text-text-dim">and</span>{' '}
                <span className="text-neon-cyan">scalable UI architecture</span>
                <span className="cursor-blink" />
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-5 py-3 rounded-md bg-neon-cyan/10 border border-neon-cyan/40 text-neon-cyan hover:bg-neon-cyan/20 hover:glow-cyan transition-all font-mono text-sm uppercase tracking-wider"
              >
                View Projects
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="/Vishakha-Ahirwar-Resume.pdf"
                download
                className="group inline-flex items-center gap-2 px-5 py-3 rounded-md bg-neon-magenta/10 border border-neon-magenta/40 text-neon-magenta hover:bg-neon-magenta/20 hover:glow-magenta transition-all font-mono text-sm uppercase tracking-wider"
              >
                <Download size={16} />
                Download Resume
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 px-5 py-3 rounded-md bg-bg-card border border-text-dim/30 text-text hover:border-neon-lime hover:text-neon-lime transition-all font-mono text-sm uppercase tracking-wider"
              >
                <Mail size={16} />
                Hire Me
              </a>
            </motion.div>

            {/* Quick stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.65 }}
              className="mt-10 grid grid-cols-3 gap-4"
            >
              {[
                { label: 'Internships', value: '04' },
                { label: 'Projects', value: '03+' },
                { label: 'Certs', value: '04' },
              ].map((s) => (
                <div key={s.label} className="panel p-4">
                  <div className="font-display font-bold text-2xl sm:text-3xl text-neon-cyan">
                    {s.value}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-text-dim mt-1">
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — 3D cube */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="lg:col-span-5"
          >
            <div className="panel scanline corner-brackets relative aspect-square max-w-[460px] mx-auto">
              <div className="absolute top-3 left-4 right-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-text-dim z-10">
                <span className="text-neon-cyan">stack.cube</span>
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-neon-lime animate-pulse" />
                  Active
                </span>
              </div>
              <div className="absolute inset-6">
                <CodeCube3D />
              </div>
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-text-dim z-10">
                <span>6 faces · 6 stacks</span>
                <span className="text-neon-magenta">Hover · Spin</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Tech marquee */}
      <div className="mt-16 border-y border-text-dim/15 py-4 overflow-hidden">
        <div className="marquee-track gap-12 font-mono text-sm uppercase tracking-widest text-text-dim">
          {[...TECH_MARQUEE, ...TECH_MARQUEE].map((t, i) => (
            <span key={i} className="flex items-center gap-12">
              <span className="hover:text-neon-cyan transition-colors">{t}</span>
              <span className="text-neon-magenta">◆</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
