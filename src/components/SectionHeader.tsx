import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}) => {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className={`mb-12 ${isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left'}`}
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-3.5 py-1 font-mono text-xs font-medium uppercase tracking-widest text-[#3B82F6] dark:border-[#00D9FF]/30 dark:bg-[#00D9FF]/10 dark:text-[#00D9FF]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#00D9FF]" />
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-[2.6rem]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-[#A0A6B5] sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
