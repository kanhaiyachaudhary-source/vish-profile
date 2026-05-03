'use client';

import { motion } from 'framer-motion';
import { Layout, Server, Link2, Palette } from 'lucide-react';

const FOCUS = [
  {
    code: 'F/01',
    icon: <Layout size={20} />,
    title: 'Frontend Engineering',
    color: 'cyan',
    blurb:
      'Pixel-perfect, responsive UIs with React, Next.js, and Redux. Component-driven design, TypeScript, and modern tooling.',
    tags: ['React', 'Next.js', 'Redux', 'Tailwind', 'TypeScript'],
  },
  {
    code: 'F/02',
    icon: <Server size={20} />,
    title: 'Full-Stack MERN',
    color: 'magenta',
    blurb:
      'End-to-end apps with MongoDB, Express, React, Node. REST APIs, auth flows, deployment, and clean separation of concerns.',
    tags: ['MongoDB', 'Express', 'Node.js', 'REST', 'Auth'],
  },
  {
    code: 'F/03',
    icon: <Link2 size={20} />,
    title: 'Blockchain & Web3',
    color: 'amber',
    blurb:
      'Ethereum smart contracts in Solidity, deployed via Truffle/Hardhat. Web3.js & Ethers.js for on-chain interaction. Built a working bank registry.',
    tags: ['Solidity', 'Ethereum', 'Web3.js', 'Ethers.js', 'Ganache'],
  },
  {
    code: 'F/04',
    icon: <Palette size={20} />,
    title: 'UI / UX Design',
    color: 'lime',
    blurb:
      'Wireframing, prototyping, and high-fidelity mockups in Figma. Translating designs into responsive, accessible production code.',
    tags: ['Figma', 'Canva', 'Prototyping', 'Responsive', 'A11y'],
  },
];

const COLOR_MAP: Record<string, { text: string; border: string; borderSolid: string; bg: string; glow: string }> = {
  cyan: {
    text: 'text-neon-cyan',
    border: 'border-neon-cyan/30 hover:border-neon-cyan',
    borderSolid: 'border-neon-cyan/30',
    bg: 'bg-neon-cyan/5',
    glow: 'hover:glow-cyan',
  },
  magenta: {
    text: 'text-neon-magenta',
    border: 'border-neon-magenta/30 hover:border-neon-magenta',
    borderSolid: 'border-neon-magenta/30',
    bg: 'bg-neon-magenta/5',
    glow: 'hover:glow-magenta',
  },
  amber: {
    text: 'text-neon-amber',
    border: 'border-neon-amber/30 hover:border-neon-amber',
    borderSolid: 'border-neon-amber/30',
    bg: 'bg-neon-amber/5',
    glow: '',
  },
  lime: {
    text: 'text-neon-lime',
    border: 'border-neon-lime/30 hover:border-neon-lime',
    borderSolid: 'border-neon-lime/30',
    bg: 'bg-neon-lime/5',
    glow: 'hover:glow-lime',
  },
};

export default function Expertise() {
  return (
    <section id="expertise" className="relative py-24 lg:py-32 px-6 lg:px-10 bg-bg-soft/40">
      <div className="absolute inset-0 bg-grid-fine opacity-30 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="section-label mb-4"
        >
          02 / Expertise
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl mb-4 max-w-4xl"
        >
          What I <span className="text-neon-magenta text-glow-magenta">build</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-text-dim text-lg max-w-2xl mb-12"
        >
          Four overlapping focus areas — from polished frontends to on-chain logic.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {FOCUS.map((f, i) => {
            const c = COLOR_MAP[f.color];
            return (
              <motion.div
                key={f.code}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`panel p-6 border ${c.border} ${c.glow} transition-all duration-300 group cursor-default`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-md ${c.bg} ${c.text} flex items-center justify-center border ${c.borderSolid}`}>
                    {f.icon}
                  </div>
                  <span className={`font-mono text-[10px] uppercase tracking-widest ${c.text}`}>
                    {f.code}
                  </span>
                </div>

                <h3 className="font-display font-semibold text-2xl mb-3 group-hover:text-glow-cyan transition-all">
                  {f.title}
                </h3>
                <p className="text-text-dim leading-relaxed mb-5">{f.blurb}</p>

                <div className="flex flex-wrap gap-2">
                  {f.tags.map((t) => (
                    <span key={t} className="tech-tag">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
