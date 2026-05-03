'use client';

import { motion } from 'framer-motion';
import { Award, Calendar, Building2 } from 'lucide-react';

const CERTS = [
  {
    code: 'C/01',
    title: 'Frontend Development',
    issuer: 'Infosys Springboard',
    year: '2025',
    color: 'cyan',
  },
  {
    code: 'C/02',
    title: 'Python Foundation',
    issuer: 'Infosys Springboard',
    year: '2026',
    color: 'magenta',
  },
  {
    code: 'C/03',
    title: 'GeoData Processing using Python',
    issuer: 'ISRO LMS',
    year: '2025',
    color: 'amber',
  },
  {
    code: 'C/04',
    title: 'SQL (Basic)',
    issuer: 'HackerRank',
    year: '2025',
    color: 'lime',
  },
];

const COLOR_MAP: Record<string, { text: string; border: string; borderL: string; bg: string }> = {
  cyan: { text: 'text-neon-cyan', border: 'border-neon-cyan/30', borderL: 'border-neon-cyan', bg: 'bg-neon-cyan/5' },
  magenta: { text: 'text-neon-magenta', border: 'border-neon-magenta/30', borderL: 'border-neon-magenta', bg: 'bg-neon-magenta/5' },
  amber: { text: 'text-neon-amber', border: 'border-neon-amber/30', borderL: 'border-neon-amber', bg: 'bg-neon-amber/5' },
  lime: { text: 'text-neon-lime', border: 'border-neon-lime/30', borderL: 'border-neon-lime', bg: 'bg-neon-lime/5' },
};

const EDUCATION = [
  {
    school: 'Apollo Institute of Technology',
    degree: 'B.Tech · Computer Science',
    period: 'Graduated June 2025',
    score: 'GPA 7.5 / 10',
    color: 'cyan',
  },
  {
    school: 'V.J. Govt. Girls Polytechnic',
    degree: 'Diploma · Computer Science',
    period: 'Jul 2019 – Jul 2022',
    score: '75.83%',
    color: 'magenta',
  },
];

export default function Certs() {
  return (
    <section id="certs" className="relative py-24 lg:py-32 px-6 lg:px-10 bg-bg-soft/40">
      <div className="absolute inset-0 bg-grid-fine opacity-20 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="section-label mb-4"
        >
          06 / Credentials
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl mb-12 max-w-4xl"
        >
          Education &amp; <span className="text-neon-amber">certs</span>
        </motion.h2>

        {/* Education */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
          {EDUCATION.map((e, i) => {
            const c = COLOR_MAP[e.color];
            return (
              <motion.div
                key={e.school}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`panel p-6 border-l-2 ${c.borderL}`}
              >
                <div className={`flex items-center gap-2 ${c.text} mb-3`}>
                  <Building2 size={16} />
                  <span className="font-mono text-[10px] uppercase tracking-widest">Education</span>
                </div>
                <h3 className="font-display font-semibold text-xl mb-1">{e.school}</h3>
                <div className="text-text-dim text-sm mb-3">{e.degree}</div>
                <div className="flex items-center gap-4 font-mono text-xs text-text-dim">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={12} /> {e.period}
                  </span>
                  <span className={c.text}>{e.score}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Certs grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CERTS.map((c, i) => {
            const cm = COLOR_MAP[c.color];
            return (
              <motion.div
                key={c.code}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={`panel p-5 corner-brackets ${cm.bg} border ${cm.border} hover:scale-[1.02] transition-transform`}
              >
                <div className={`${cm.text} mb-3`}>
                  <Award size={22} />
                </div>
                <div className={`font-mono text-[10px] uppercase tracking-widest ${cm.text} mb-1`}>
                  {c.code} · {c.year}
                </div>
                <h3 className="font-display font-semibold text-base leading-tight mb-2">
                  {c.title}
                </h3>
                <div className="text-text-dim font-mono text-xs">{c.issuer}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
