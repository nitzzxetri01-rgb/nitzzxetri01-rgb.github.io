import type React from 'react';

/**
 * Updates CSS custom properties (--mx, --my) for subtle pointer-tracked
 * card spotlight effects without triggering React re-renders.
 */
export const handleSpotlightMove = (
  e: React.PointerEvent<HTMLElement>,
): void => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
};
