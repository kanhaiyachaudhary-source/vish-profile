'use client';

import { motion } from 'framer-motion';
import { Github, ExternalLink, Code, Utensils, Plane, Lock } from 'lucide-react';

const PROJECTS = [
  {
    code: 'P/01',
    title: 'Restaurant Website',
    type: 'React.js · Tailwind · Netlify',
    icon: <Utensils size={28} />,
    color: 'cyan',
    blurb:
      'A polished restaurant site letting users browse the menu, book tables, and place online orders — built with React, Tailwind, and vanilla JS interactivity. Hosted on Netlify.',
    bullets: [
      'Browse menu, book tables, order online',
      'Responsive across mobile & desktop',
      'Deployed live on Netlify',
    ],
    stack: ['React.js', 'Tailwind', 'JavaScript', 'Netlify'],
  },
  {
    code: 'P/02',
    title: 'Travel & Tourism Site',
    type: 'React.js · Tailwind',
    icon: <Plane size={28} />,
    color: 'magenta',
    blurb:
      'A travel & tourism platform built for agencies, tour operators, and travel bloggers — showcasing destinations, trip booking flows, and travel insights.',
    bullets: [
      'Destination showcase + booking flows',
      'Built for agencies & travel bloggers',
      'Tailwind-styled, JS-powered interactivity',
    ],
    stack: ['React.js', 'Tailwind', 'JavaScript'],
  },
  {
    code: 'P/03',
    title: 'Bank Registry System',
    type: 'Blockchain · Ethereum · Solidity',
    icon: <Lock size={28} />,
    color: 'amber',
    blurb:
      'A blockchain-backed bank registry on Ethereum, using Solidity smart contracts and Ganache for local testing. Deployed via Truffle/Hardhat with Web3.js & Ethers.js for on-chain interaction.',
    bullets: [
      'Solidity smart contracts on Ethereum',
      'Local testing via Ganache',
      'Truffle/Hardhat deployment + Web3.js / Ethers.js',
    ],
    stack: ['Solidity', 'Ethereum', 'Ganache', 'Truffle', 'Hardhat', 'Web3.js'],
  },
];

const COLOR_MAP: Record<string, { text: string; border: string; bg: string; glow: string }> = {
  cyan: {
    text: 'text-neon-cyan',
    border: 'border-neon-cyan',
    bg: 'bg-neon-cyan/10',
    glow: 'hover:glow-cyan',
  },
  magenta: {
    text: 'text-neon-magenta',
    border: 'border-neon-magenta',
    bg: 'bg-neon-magenta/10',
    glow: 'hover:glow-magenta',
  },
  amber: {
    text: 'text-neon-amber',
    border: 'border-neon-amber',
    bg: 'bg-neon-amber/10',
    glow: '',
  },
};

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 lg:py-32 px-6 lg:px-10 bg-bg-soft/40">
      <div className="absolute inset-0 bg-grid-fine opacity-20 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="section-label mb-4"
        >
          04 / Projects
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl mb-12 max-w-4xl"
        >
          Selected <span className="text-neon-magenta text-glow-magenta">work</span>
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {PROJECTS.map((p, i) => {
            const c = COLOR_MAP[p.color];
            return (
              <motion.div
                key={p.code}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className={`panel ${c.glow} corner-brackets group transition-all duration-300 overflow-hidden`}
              >
                {/* Visual header */}
                <div className={`relative aspect-[16/10] ${c.bg} border-b ${c.border}/30 flex items-center justify-center overflow-hidden`}>
                  <div className="absolute inset-0 bg-grid-fine opacity-40" />
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    className={`relative ${c.text} z-10`}
                  >
                    <div className={`w-20 h-20 rounded-lg ${c.bg} border ${c.border} flex items-center justify-center backdrop-blur-sm`}>
                      {p.icon}
                    </div>
                  </motion.div>

                  {/* Decorative code lines */}
                  <div className="absolute inset-0 flex flex-col justify-end p-4 font-mono text-[9px] text-text-dim/40 leading-relaxed">
                    <div>{'<Component />'}</div>
                    <div>{'  return ('}</div>
                    <div>{'    <div className="..."'}</div>
                    <div>{'  )'}</div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className={`font-mono text-[10px] uppercase tracking-widest ${c.text} mb-2`}>
                    {p.code} · {p.type}
                  </div>
                  <h3 className="font-display font-semibold text-xl mb-3">{p.title}</h3>
                  <p className="text-text-dim text-sm leading-relaxed mb-4">{p.blurb}</p>

                  <ul className="space-y-1.5 mb-4">
                    {p.bullets.map((b, bi) => (
                      <li key={bi} className="flex gap-2 text-xs text-text-dim">
                        <span className={c.text}>▸</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <span key={s} className="tech-tag">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* GitHub callout */}
        <motion.a
          href="https://github.com/Kevishakha"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 panel p-5 flex items-center justify-between hover:border-neon-cyan transition-colors group"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-md bg-bg-soft border border-text-dim/20 flex items-center justify-center text-text group-hover:text-neon-cyan transition-colors">
              <Github size={22} />
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-text-dim">
                More on GitHub
              </div>
              <div className="font-display font-semibold text-lg">github.com/Kevishakha</div>
            </div>
          </div>
          <ExternalLink size={18} className="text-text-dim group-hover:text-neon-cyan transition-colors" />
        </motion.a>
      </div>
    </section>
  );
}
