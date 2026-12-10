import React, { useEffect, useMemo } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

interface Particle {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
  color: string;
}

export const BackgroundEffects: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  // Smooth mouse-following glow for desktop without triggering React re-renders
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 24, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 24, mass: 0.4 });

  useEffect(() => {
    if (shouldReduceMotion) return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - 220);
      mouseY.set(e.clientY - 220);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY, shouldReduceMotion]);

  const particles = useMemo<Particle[]>(() => {
    const colors = ['#3B82F6', '#00D9FF', '#8B5CF6'];
    return Array.from({ length: 18 }, (_, i) => ({
      id: i,
      left: `${(i * 19 + 7) % 94}%`,
      top: `${(i * 29 + 11) % 90}%`,
      size: (i % 3) + 2,
      duration: 6 + (i % 5) * 1.6,
      delay: (i % 6) * 0.5,
      color: colors[i % colors.length],
    }));
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle animated cyber grid */}
      <div className="cyber-grid absolute inset-0 opacity-70 dark:opacity-100" />

      {/* Radial vignette so grid softens toward edges */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 25%, transparent 15%, var(--bg-primary) 85%)',
        }}
      />

      {/* Slowly moving gradient lights */}
      <div
        className="animate-orb-drift absolute -left-32 -top-24 h-[460px] w-[460px] rounded-full opacity-25 blur-[120px] dark:opacity-30"
        style={{ background: 'radial-gradient(circle, #3B82F6 0%, transparent 70%)' }}
      />
      <div
        className="animate-orb-drift absolute -right-28 top-1/4 h-[420px] w-[420px] rounded-full opacity-20 blur-[120px] dark:opacity-25"
        style={{
          background: 'radial-gradient(circle, #8B5CF6 0%, transparent 70%)',
          animationDelay: '-5s',
        }}
      />
      <div
        className="animate-orb-drift absolute bottom-0 left-1/3 h-[380px] w-[380px] rounded-full opacity-15 blur-[120px] dark:opacity-20"
        style={{
          background: 'radial-gradient(circle, #00D9FF 0%, transparent 70%)',
          animationDelay: '-9s',
        }}
      />

      {/* Floating glowing particles */}
      {!shouldReduceMotion &&
        particles.map((p) => (
          <motion.span
            key={p.id}
            className="absolute rounded-full opacity-40 dark:opacity-60"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              boxShadow: `0 0 10px ${p.color}`,
              willChange: 'transform, opacity',
            }}
            animate={{
              y: [0, -24, 0],
              opacity: [0.25, 0.75, 0.25],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}

      {/* Mouse-following desktop glow */}
      {!shouldReduceMotion && (
        <motion.div
          className="hidden h-[440px] w-[440px] rounded-full opacity-20 blur-[100px] dark:opacity-25 lg:block"
          style={{
            x: smoothX,
            y: smoothY,
            background:
              'radial-gradient(circle, rgba(0, 217, 255, 0.45) 0%, rgba(139, 92, 246, 0.25) 45%, transparent 72%)',
            willChange: 'transform',
          }}
        />
      )}
    </div>
  );
};
