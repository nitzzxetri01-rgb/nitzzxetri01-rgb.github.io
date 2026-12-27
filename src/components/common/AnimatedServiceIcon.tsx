import React from 'react';
import { motion } from 'framer-motion';
import type { IconKey, ServiceId } from '../../data/portfolioData';
import { EditorialIcon } from './EditorialIcon';

interface AnimatedServiceIconProps {
  serviceId: ServiceId;
  icon: IconKey;
  active?: boolean;
  className?: string;
}

/**
 * Custom GPU-accelerated micro-motion per service discipline (transform & opacity only).
 */
export const AnimatedServiceIcon: React.FC<AnimatedServiceIconProps> = ({
  serviceId,
  icon,
  active = false,
  className = 'h-5 w-5',
}) => {
  const animateProps = (() => {
    if (!active) return { scale: 1, rotate: 0, y: 0, opacity: 1 };
    switch (serviceId) {
      case 'academic':
        return { y: [0, -2.5, 0], rotate: [0, -3, 0] };
      case 'web':
        return { scale: [1, 1.09, 1], opacity: [0.9, 1, 0.9] };
      case 'graphic':
        return { rotate: [0, -10, 6, 0] };
      case 'animation':
        return { scale: [1, 1.15, 0.96, 1], rotate: [0, 14, 0] };
      case 'automation':
        return { rotate: [0, 8, -8, 0], scale: [1, 1.06, 1] };
    }
  })();

  return (
    <motion.div
      animate={animateProps}
      whileHover={{ scale: 1.14, rotate: serviceId === 'graphic' ? -8 : 4 }}
      transition={{
        duration: active ? 2.6 : 0.28,
        repeat: active ? Infinity : 0,
        ease: 'easeInOut',
      }}
      className="flex items-center justify-center"
    >
      <EditorialIcon name={icon} className={className} strokeWidth={1.45} />
    </motion.div>
  );
};
