import React from 'react';

interface SignatureSvgProps {
  className?: string;
}

/**
 * Custom minimal calligraphic SVG signature rendered in warm ivory (#EAE0D5).
 */
export const SignatureSvg: React.FC<SignatureSvgProps> = ({
  className = 'h-10 w-auto',
}) => {
  return (
    <svg
      viewBox="0 0 210 62"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Nitesh Chettri calligraphic signature"
      role="img"
    >
      <path
        d="M12 45C17 29 22 14 27 10C29 22 28 38 30 46C34 38 41 18 47 13C49 23 47 36 50 43C54 41 59 29 63 27C63 33 61 40 65 41C71 42 78 22 83 14C81 26 75 45 77 48C80 50 88 33 93 29C92 34 90 39 94 40C99 41 106 31 109 28C105 33 102 41 109 41C117 41 128 24 134 15C131 24 127 36 129 41C133 43 141 31 146 28C144 33 143 39 148 40C156 41 169 27 177 20C173 27 167 36 171 39C176 42 190 34 199 28"
        stroke="#EAE0D5"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M52 24C67 21 88 18 112 16"
        stroke="#EAE0D5"
        strokeWidth="1.15"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M24 53C64 49 124 44 186 43"
        stroke="#9E1B24"
        strokeWidth="1.15"
        strokeLinecap="round"
        opacity="0.88"
      />
    </svg>
  );
};
