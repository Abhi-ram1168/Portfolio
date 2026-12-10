import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface LoadingScreenProps {
  isVisible: boolean;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ isVisible }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeOut' } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#07080D] text-white"
          aria-label="Loading portfolio"
        >
          <div className="relative flex flex-col items-center gap-5">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#00D9FF]/30 bg-[#10131C] shadow-glow-cyan"
            >
              <span className="font-display text-xl font-bold tracking-wider gradient-text-animated">
                MA
              </span>
              {!shouldReduceMotion && (
                <motion.span
                  className="absolute inset-0 rounded-2xl border border-[#8B5CF6]/50"
                  animate={{ scale: [1, 1.25, 1], opacity: [0.7, 0, 0.7] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              )}
            </motion.div>

            <div className="text-center">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#00D9FF]">
                Mahadasa Abhiram
              </p>
              <p className="mt-1 text-xs text-[#A0A6B5]">
                Data Science &bull; Analytics &bull; Frontend
              </p>
            </div>

            <div className="h-1 w-44 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#3B82F6] via-[#00D9FF] to-[#8B5CF6]"
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: shouldReduceMotion ? 0.1 : 0.7, ease: 'easeInOut' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
