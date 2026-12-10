import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  BarChart2,
  Binary,
  BrainCircuit,
  Code,
  Database,
  FileSpreadsheet,
  GitBranch,
  Globe,
  LineChart,
  Palette,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';
import {
  SKILL_CATEGORIES,
  SKILLS,
  type SkillCategoryId,
  type SkillItem,
} from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const getSkillIcon = (id: string) => {
  switch (id) {
    case 'power-bi':
    case 'data-visualization':
      return BarChart2;
    case 'excel':
      return FileSpreadsheet;
    case 'dax':
      return Binary;
    case 'python':
    case 'java':
    case 'r-lang':
      return Terminal;
    case 'html5':
    case 'react-placeholder':
      return Globe;
    case 'css3':
      return Palette;
    case 'js-placeholder':
      return Code;
    case 'pandas':
    case 'numpy':
      return Database;
    case 'matplotlib':
    case 'seaborn':
      return LineChart;
    case 'scikit-learn':
    case 'random-forest':
    case 'classification':
    case 'model-evaluation':
      return BrainCircuit;
    case 'eda':
      return GitBranch;
    default:
      return Wrench;
  }
};

const accentStyles: Record<SkillItem['accent'], { badge: string; glow: string; icon: string }> = {
  blue: {
    badge: 'border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#3B82F6]',
    glow: 'hover:shadow-glow-blue',
    icon: 'text-[#3B82F6]',
  },
  cyan: {
    badge: 'border-[#00D9FF]/30 bg-[#00D9FF]/10 text-[#0891B2] dark:text-[#00D9FF]',
    glow: 'hover:shadow-glow-cyan',
    icon: 'text-[#0891B2] dark:text-[#00D9FF]',
  },
  purple: {
    badge: 'border-[#8B5CF6]/30 bg-[#8B5CF6]/10 text-[#7C3AED] dark:text-[#C4B5FD]',
    glow: 'hover:shadow-glow-purple',
    icon: 'text-[#8B5CF6]',
  },
};

const SkillCard: React.FC<{ skill: SkillItem; index: number }> = ({
  skill,
  index,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const Icon = getSkillIcon(skill.id);
  const style = accentStyles[skill.accent];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: -y * 8, rotateY: x * 8 });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0 });

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 18, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.03, 0.25) }}
      style={{
        transform: `perspective(800px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: 'transform 160ms ease-out',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      className={`animated-border-card glass-card group relative flex flex-col justify-between p-5 transition-shadow duration-300 ${style.glow} ${
        skill.isPlaceholder ? 'border-dashed border-[#8B5CF6]/40' : ''
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <motion.div
            animate={
              shouldReduceMotion
                ? undefined
                : { y: [0, -3, 0] }
            }
            transition={{
              duration: 3.5 + (index % 3) * 0.6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-900/10 bg-slate-100 dark:border-white/10 dark:bg-[#07080D]"
          >
            <Icon className={`h-5 w-5 ${style.icon}`} />
          </motion.div>

          <span
            className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${style.badge}`}
          >
            {skill.isPlaceholder ? 'Editable Future Slot' : skill.levelTag}
          </span>
        </div>

        <h3 className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-white">
          {skill.name}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-[#A0A6B5]">
          {skill.detail}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-900/10 pt-3 text-xs text-slate-500 dark:border-white/10 dark:text-[#A0A6B5]">
        <span className="font-mono">{skill.categoryLabel}</span>
        {skill.isPlaceholder && (
          <span className="inline-flex items-center gap-1 text-[#8B5CF6]">
            <Sparkles className="h-3 w-3" />
            Learning track
          </span>
        )}
      </div>
    </motion.div>
  );
};

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategoryId>('all');

  const filteredSkills =
    selectedCategory === 'all'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Toolkit"
          title="Skills & Capabilities"
          subtitle="Verified competencies from my coursework, internship, and projects — organized without arbitrary percentage bars. JavaScript and React are clearly marked as editable future-learning slots."
        />

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Skill categories"
          className="mb-10 flex flex-wrap justify-center gap-2"
        >
          {SKILL_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? 'text-white shadow-glow-blue'
                    : 'border border-slate-900/10 bg-white/75 text-slate-700 hover:border-[#3B82F6]/50 dark:border-white/10 dark:bg-[#10131C] dark:text-[#A0A6B5] dark:hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skills-category-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6]"
                  />
                )}
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, idx) => (
              <SkillCard key={skill.id} skill={skill} index={idx} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
