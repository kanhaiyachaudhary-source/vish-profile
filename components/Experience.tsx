'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { ChevronRight, Briefcase } from 'lucide-react';

const EXPERIENCE = [
  {
    code: 'X/01',
    role: 'Blockchain Intern',
    company: 'Vois For Tech',
    period: 'Jan 10 – Feb 09, 2025',
    color: 'amber',
    summary:
      'Built a Bank Registry System using Ethereum smart contracts and Solidity, with Ganache for local testing.',
    points: [
      'Developed a Bank Registry System using Blockchain technology.',
      'Implemented on Ethereum Blockchain using Ganache for local testing.',
      'Ensured secure and transparent storage of bank records.',
    ],
    stack: ['Solidity', 'Ethereum', 'Ganache', 'Web3.js'],
  },
  {
    code: 'X/02',
    role: 'MERN Stack Developer Intern',
    company: 'MainFlow Services',
    period: 'Jan 05 – Mar 05, 2025',
    color: 'cyan',
    summary:
      'Built full-stack web applications using MongoDB, Express, React, and Node — focused on responsiveness and code quality.',
    points: [
      'Developed full-stack web applications across the MERN stack.',
      'Built responsive, user-friendly interfaces.',
      'Participated in code reviews & debugging — improving code quality and performance.',
    ],
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
  },
  {
    code: 'X/03',
    role: 'Front-End Developer',
    company: 'Namrata Universal · ProjectsLink',
    period: 'Sep 20 – Dec 31, 2024',
    color: 'magenta',
    summary:
      'Developed responsive, dynamic UIs in React, Next.js, and Redux — collaborated with designers to ship pixel-perfect pages.',
    points: [
      'Built responsive UIs using React.js, Next.js, and Redux.',
      'Collaborated with designers and back-end devs on pixel-perfect UI/UX.',
      'Wrote clean HTML, Tailwind/Bootstrap CSS, and modern JavaScript (ES6+).',
    ],
    stack: ['React', 'Next.js', 'Redux', 'Tailwind', 'Bootstrap'],
  },
  {
    code: 'X/04',
    role: 'Apprentice Developer',
    company: 'SMPS Innovation Pvt. Ltd.',
    period: 'May – June 2021',
    color: 'lime',
    summary:
      'Hands-on apprenticeship in ASP.NET MVC 4 with C#. Built a Sports Management System covering UI, business logic, and DB.',
    points: [
      'Completed a hands-on apprenticeship in ASP.NET MVC 4 with C#.',
      'Built a Sports Management System web app — UI, business logic, DB.',
      'Learned end-to-end web application development practices.',
    ],
    stack: ['ASP.NET MVC', 'C#', 'SQL Server'],
  },
];

const COLOR_MAP: Record<string, { text: string; border: string; bg: string; ring: string }> = {
  cyan: { text: 'text-neon-cyan', border: 'border-neon-cyan', bg: 'bg-neon-cyan', ring: 'ring-neon-cyan/40' },
  magenta: { text: 'text-neon-magenta', border: 'border-neon-magenta', bg: 'bg-neon-magenta', ring: 'ring-neon-magenta/40' },
  lime: { text: 'text-neon-lime', border: 'border-neon-lime', bg: 'bg-neon-lime', ring: 'ring-neon-lime/40' },
  amber: { text: 'text-neon-amber', border: 'border-neon-amber', bg: 'bg-neon-amber', ring: 'ring-neon-amber/40' },
};

export default function Experience() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section id="experience" className="relative py-24 lg:py-32 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="section-label mb-4"
        >
          03 / Experience
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl mb-12 max-w-4xl"
        >
          Where I&rsquo;ve <span className="text-neon-cyan text-glow-cyan">shipped</span>
        </motion.h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 lg:left-6 top-2 bottom-2 w-px bg-gradient-to-b from-neon-cyan via-neon-magenta to-neon-amber" />

          <div className="space-y-4">
            {EXPERIENCE.map((e, i) => {
              const c = COLOR_MAP[e.color];
              const isOpen = open === i;
              return (
                <motion.div
                  key={e.code}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="relative pl-12 lg:pl-16"
                >
                  {/* Diamond node */}
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className={`absolute left-0 lg:left-2 top-4 w-9 h-9 rotate-45 ${c.bg}/20 border-2 ${c.border} ring-4 ${c.ring} flex items-center justify-center transition-all hover:scale-110`}
                    aria-label={`Toggle ${e.role}`}
                  >
                    <span className={`-rotate-45 ${c.text}`}>
                      <Briefcase size={14} />
                    </span>
                  </button>

                  <div
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className={`panel p-5 lg:p-6 cursor-pointer transition-all border ${
                      isOpen ? c.border : 'border-text-dim/15 hover:border-text-dim/40'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <div className={`font-mono text-[10px] uppercase tracking-widest ${c.text} mb-1`}>
                          {e.code} · {e.period}
                        </div>
                        <h3 className="font-display font-semibold text-xl lg:text-2xl">
                          {e.role}
                        </h3>
                        <div className="text-text-dim font-mono text-sm mt-1">{e.company}</div>
                      </div>
                      <ChevronRight
                        size={20}
                        className={`text-text-dim transition-transform shrink-0 mt-1 ${
                          isOpen ? 'rotate-90' : ''
                        }`}
                      />
                    </div>

                    <p className="text-text-dim leading-relaxed">{e.summary}</p>

                    <motion.div
                      initial={false}
                      animate={{
                        height: isOpen ? 'auto' : 0,
                        opacity: isOpen ? 1 : 0,
                      }}
                      transition={{ duration: 0.35 }}
                      className="overflow-hidden"
                    >
                      <ul className="mt-5 space-y-2 pt-4 border-t border-text-dim/10">
                        {e.points.map((p, pi) => (
                          <li key={pi} className="flex gap-3 text-sm text-text-dim leading-relaxed">
                            <span className={`${c.text} font-mono shrink-0`}>{'>'}</span>
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-2 mt-4">
                        {e.stack.map((s) => (
                          <span key={s} className="tech-tag">
                            {s}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
