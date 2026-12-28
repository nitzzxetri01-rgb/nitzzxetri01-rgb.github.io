import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Razor-thin crimson scroll-progress rail pinned to the top viewport edge.
 */
export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#9E1B24] via-[#C82333] to-[#EAE0D5]/80"
    />
  );
};
