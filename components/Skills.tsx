'use client';

import { motion } from 'framer-motion';
import { Code2, Layers, Wrench, Brain } from 'lucide-react';

const SKILL_GROUPS = [
  {
    code: 'S/01',
    icon: <Code2 size={18} />,
    color: 'cyan',
    title: 'Languages',
    skills: [
      { name: 'JavaScript', level: 90 },
      { name: 'Java', level: 82 },
      { name: 'HTML / CSS', level: 90 },
      { name: 'Python', level: 78 },
      { name: 'SQL', level: 78 },
    ],
  },
  {
    code: 'S/02',
    icon: <Layers size={18} />,
    color: 'magenta',
    title: 'Frameworks & Libraries',
    skills: [
      { name: 'React.js', level: 90 },
      { name: 'Next.js', level: 82 },
      { name: 'Node.js / Express', level: 80 },
      { name: 'Tailwind CSS', level: 88 },
      { name: 'Redux', level: 78 },
    ],
  },
  {
    code: 'S/03',
    icon: <Wrench size={18} />,
    color: 'amber',
    title: 'Tools & Platforms',
    skills: [
      { name: 'Git / GitHub', level: 88 },
      { name: 'MongoDB', level: 80 },
      { name: 'Figma', level: 82 },
      { name: 'Truffle / Hardhat', level: 72 },
      { name: 'Notion', level: 85 },
    ],
  },
  {
    code: 'S/04',
    icon: <Brain size={18} />,
    color: 'lime',
    title: 'CS Fundamentals',
    skills: [
      { name: 'Data Structures & Algo', level: 80 },
      { name: 'OOP', level: 85 },
      { name: 'DBMS', level: 80 },
      { name: 'Operating Systems', level: 75 },
      { name: 'Computer Networks', level: 75 },
    ],
  },
];

const COLOR_MAP: Record<string, { text: string; borderL: string; bar: string }> = {
  cyan: { text: 'text-neon-cyan', borderL: 'border-neon-cyan', bar: 'bg-neon-cyan' },
  magenta: { text: 'text-neon-magenta', borderL: 'border-neon-magenta', bar: 'bg-neon-magenta' },
  amber: { text: 'text-neon-amber', borderL: 'border-neon-amber', bar: 'bg-neon-amber' },
  lime: { text: 'text-neon-lime', borderL: 'border-neon-lime', bar: 'bg-neon-lime' },
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 lg:py-32 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="section-label mb-4"
        >
          05 / Skills
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl mb-12 max-w-4xl"
        >
          Tech <span className="text-neon-cyan text-glow-cyan">.</span>matrix
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SKILL_GROUPS.map((g, gi) => {
            const c = COLOR_MAP[g.color];
            return (
              <motion.div
                key={g.code}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: gi * 0.1 }}
                className={`panel p-6 border-l-2 ${c.borderL}`}
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className={`${c.text}`}>{g.icon}</div>
                    <h3 className="font-display font-semibold text-xl">{g.title}</h3>
                  </div>
                  <span className={`font-mono text-[10px] uppercase tracking-widest ${c.text}`}>
                    {g.code}
                  </span>
                </div>

                <div className="space-y-3">
                  {g.skills.map((s, si) => (
                    <div key={s.name}>
                      <div className="flex items-baseline justify-between mb-1.5">
                        <span className="font-mono text-sm text-text">{s.name}</span>
                        <span className="font-mono text-[10px] text-text-dim">{s.level}%</span>
                      </div>
                      <div className="h-1 bg-bg-soft rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${s.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.2 + si * 0.05 }}
                          className={`h-full ${c.bar} rounded-full`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Soft skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 panel p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-xl">Soft Skills</h3>
            <span className="font-mono text-[10px] uppercase tracking-widest text-neon-magenta">
              S/05
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {['Problem Solving', 'Critical Thinking', 'Adaptability', 'Learning Mindset', 'Collaboration', 'Code Reviews'].map((s) => (
              <span key={s} className="tech-tag">{s}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
