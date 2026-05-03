'use client';

import { motion } from 'framer-motion';
import { MapPin, GraduationCap, Code2, Sparkles } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="section-label mb-4"
        >
          01 / Profile
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl mb-12 max-w-3xl"
        >
          About <span className="text-neon-cyan text-glow-cyan">.</span>me
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left — ID card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="panel p-6 corner-brackets relative overflow-hidden">
              <div className="flex items-center justify-between mb-6">
                <div className="font-mono text-[10px] uppercase tracking-widest text-neon-cyan">
                  DEV-CARD / V1
                </div>
                <div className="font-mono text-[10px] text-text-dim">
                  ID: VA-284003
                </div>
              </div>

              {/* Avatar block */}
              <div className="relative w-full aspect-square max-w-[200px] mx-auto mb-6 panel bg-bg-soft flex items-center justify-center">
                <div className="font-display font-bold text-7xl bg-gradient-to-br from-neon-cyan via-neon-magenta to-neon-lime bg-clip-text text-transparent">
                  VA
                </div>
                <div className="absolute inset-0 bg-grid-fine opacity-30 pointer-events-none" />
                <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-neon-cyan" />
                <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-neon-cyan" />
                <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-neon-cyan" />
                <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-neon-cyan" />
              </div>

              <div className="space-y-3 font-mono text-xs">
                <Row label="Name" value="Vishakha Ahirwar" />
                <Row label="Role" value="Full-Stack Developer" highlight />
                <Row label="Stack" value="MERN · Next · Web3" />
                <Row label="Location" value="Jhansi · India" />
                <Row label="Status" value="Open to Work" highlight color="lime" />
              </div>
            </div>
          </motion.div>

          {/* Right — bio */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-7 space-y-5"
          >
            <p className="text-lg leading-relaxed text-text-dim">
              I&rsquo;m a <span className="text-neon-cyan">motivated, detail-oriented developer</span>{' '}
              with a strong problem-solving mindset and a love for shipping clean,
              responsive web experiences. My focus areas span the{' '}
              <span className="text-neon-magenta">MERN stack</span>,{' '}
              <span className="text-neon-magenta">React/Next.js frontends</span>, and{' '}
              <span className="text-neon-amber">Ethereum-based dApps</span>.
            </p>

            <p className="text-lg leading-relaxed text-text-dim">
              I&rsquo;ve built full-stack apps across four internships — from a{' '}
              <span className="text-neon-lime">blockchain-backed Bank Registry</span>{' '}
              on Ethereum to{' '}
              <span className="text-neon-lime">production-grade React UIs</span>{' '}
              with Next.js, Redux, and Tailwind. I care about pixel-perfect design,
              code quality, and writing things that don&rsquo;t break in production.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <InfoCard
                icon={<GraduationCap size={18} />}
                label="Education"
                title="B.Tech · CSE"
                sub="Apollo Institute of Technology · 2025"
                color="cyan"
              />
              <InfoCard
                icon={<MapPin size={18} />}
                label="Based In"
                title="Jhansi, UP"
                sub="284003 · India"
                color="magenta"
              />
              <InfoCard
                icon={<Code2 size={18} />}
                label="Specialization"
                title="MERN + Web3"
                sub="React · Node · Solidity"
                color="lime"
              />
              <InfoCard
                icon={<Sparkles size={18} />}
                label="GPA"
                title="7.5 / 10"
                sub="B.Tech CSE · Graduated Jun 2025"
                color="amber"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Row({
  label,
  value,
  highlight,
  color = 'cyan',
}: {
  label: string;
  value: string;
  highlight?: boolean;
  color?: 'cyan' | 'lime' | 'magenta';
}) {
  const colorClass =
    color === 'lime'
      ? 'text-neon-lime'
      : color === 'magenta'
      ? 'text-neon-magenta'
      : 'text-neon-cyan';
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-text-dim/10 pb-2 last:border-0">
      <span className="text-text-dim/70 uppercase tracking-widest text-[10px]">{label}</span>
      <span className={highlight ? `${colorClass} text-right` : 'text-text text-right'}>
        {value}
      </span>
    </div>
  );
}

function InfoCard({
  icon,
  label,
  title,
  sub,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  title: string;
  sub: string;
  color: 'cyan' | 'magenta' | 'lime' | 'amber';
}) {
  const colorMap = {
    cyan: { text: 'text-neon-cyan', border: 'border-neon-cyan' },
    magenta: { text: 'text-neon-magenta', border: 'border-neon-magenta' },
    lime: { text: 'text-neon-lime', border: 'border-neon-lime' },
    amber: { text: 'text-neon-amber', border: 'border-neon-amber' },
  };
  const c = colorMap[color];
  return (
    <div className={`panel p-4 border-l-2 ${c.border}`}>
      <div className={`flex items-center gap-2 ${c.text}`}>
        {icon}
        <span className="font-mono text-[10px] uppercase tracking-widest">{label}</span>
      </div>
      <div className="mt-2 font-display font-semibold text-lg text-text">{title}</div>
      <div className="font-mono text-xs text-text-dim mt-0.5">{sub}</div>
    </div>
  );
}
