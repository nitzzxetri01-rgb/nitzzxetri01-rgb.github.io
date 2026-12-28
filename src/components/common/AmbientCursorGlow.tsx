import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Subtle ambient crimson cursor spotlight for desktop pointer devices.
 * Automatically disabled on touch screens and when prefers-reduced-motion is set.
 */
export const AmbientCursorGlow: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const rawX = useMotionValue(-600);
  const rawY = useMotionValue(-600);

  const x = useSpring(rawX, { stiffness: 90, damping: 24, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 90, damping: 24, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const check = () => setEnabled(finePointer.matches && !reduced.matches);
    check();

    finePointer.addEventListener('change', check);
    reduced.addEventListener('change', check);
    return () => {
      finePointer.removeEventListener('change', check);
      reduced.removeEventListener('change', check);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX - 260);
      rawY.set(e.clientY - 260);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className="pointer-events-none fixed top-0 left-0 z-10 h-[520px] w-[520px] rounded-full opacity-55 will-change-transform"
    >
      <div
        className="h-full w-full rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(158, 27, 36, 0.16) 0%, rgba(158, 27, 36, 0.05) 38%, rgba(11, 9, 10, 0) 70%)',
        }}
      />
    </motion.div>
  );
};
