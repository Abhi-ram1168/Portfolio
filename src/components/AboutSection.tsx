import React from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Briefcase,
  Code2,
  Cpu,
  GraduationCap,
  Layers,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const ABOUT_CARDS = [
  {
    icon: GraduationCap,
    title: 'B.Tech Data Science',
    description:
      'Pursuing B.Tech CSE (Data Science) at ANITS, Visakhapatnam (2024–2028) with a CGPA of 7.05 / 10 after Semester IV.',
    accent: 'text-[#00D9FF]',
    direction: -24,
  },
  {
    icon: BarChart3,
    title: 'Power BI & Excel Analytics',
    description:
      'Building business dashboards using Power BI (DAX measures, slicers, KPIs) and structured spreadsheet analysis in Microsoft Excel.',
    accent: 'text-[#3B82F6]',
    direction: 24,
  },
  {
    icon: Cpu,
    title: 'Machine Learning & EDA',
    description:
      'Applying Python (Pandas, NumPy, Matplotlib, Seaborn, Scikit-learn) and R for data cleaning, exploratory analysis, and classification.',
    accent: 'text-[#8B5CF6]',
    direction: -24,
  },
  {
    icon: Code2,
    title: 'Frontend Development',
    description:
      'Crafting responsive HTML5 and CSS3 layouts while expanding into modern interactive JavaScript and React web experiences.',
    accent: 'text-[#00D9FF]',
    direction: 24,
  },
  {
    icon: Briefcase,
    title: 'IBM ICE with Q2D Internship',
    description:
      'Completed the PEARL AI & ML Internship Program (May – Jul 2026) and delivered an EdTech academic risk early-warning project.',
    accent: 'text-[#3B82F6]',
    direction: -24,
  },
  {
    icon: Layers,
    title: 'Practical Project Delivery',
    description:
      'From an R Shiny gaming risk dashboard to hackathon concepts like RAIN-SHIELD AI and ongoing CareerOS B.Tech major project.',
    accent: 'text-[#8B5CF6]',
    direction: 24,
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title={PROFILE.aboutTitle}
          subtitle={PROFILE.aboutIntro}
        />

        {/* Narrative Intro Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="animated-border-card glass-card mb-10 p-6 sm:p-8"
        >
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="text-base leading-relaxed text-slate-700 dark:text-[#A0A6B5] sm:text-lg">
                {PROFILE.aboutSummary}
              </p>
            </div>
            <div className="lg:col-span-4">
              <p className="mb-2.5 flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#3B82F6] dark:text-[#00D9FF]">
                <Sparkles className="h-3.5 w-3.5" />
                Core Interests
              </p>
              <div className="flex flex-wrap gap-2">
                {PROFILE.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-lg border border-slate-900/10 bg-slate-100/90 px-2.5 py-1 text-xs font-medium text-slate-800 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Animated Information Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ABOUT_CARDS.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.article
                key={card.title}
                initial={{ opacity: 0, x: card.direction, y: 14 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                whileHover={{ y: -5 }}
                className="animated-border-card glass-card group p-6 transition-shadow duration-300 hover:shadow-glow-blue"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-900/10 bg-slate-100 transition-transform duration-300 group-hover:scale-110 dark:border-white/10 dark:bg-[#07080D]">
                  <Icon className={`h-5 w-5 ${card.accent}`} />
                </div>
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#A0A6B5]">
                  {card.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
