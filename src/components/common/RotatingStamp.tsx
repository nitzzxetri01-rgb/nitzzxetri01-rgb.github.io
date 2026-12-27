import React from 'react';

interface RotatingStampProps {
  text: string;
  className?: string;
}

export const RotatingStamp: React.FC<RotatingStampProps> = ({
  text,
  className = '',
}) => {
  const repeated = text.trimEnd() + ' ';
  const pathId = 'hero-orbit-stamp-path';

  return (
    <div
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-white/12 bg-[#0B090A]/80 backdrop-blur-[2px] sm:h-28 sm:w-28 lg:h-32 lg:w-32">
        <svg
          viewBox="0 0 144 144"
          className="h-full w-full animate-spin-slow"
        >
          <defs>
            <path
              id={pathId}
              d="M 72, 72 m -52, 0 a 52,52 0 1,1 104,0 a 52,52 0 1,1 -104,0"
            />
          </defs>
          <text
            fill="#EAE0D5"
            fontSize="8.8"
            fontWeight="500"
            letterSpacing="2.2"
            fontFamily="Inter, sans-serif"
            opacity="0.9"
          >
            <textPath href={`#${pathId}`} startOffset="0%">
              {repeated}
            </textPath>
          </text>
        </svg>

        {/* Center crimson geometric spark */}
        <div className="absolute flex h-7 w-7 items-center justify-center rounded-full border border-[#9E1B24]/60 bg-[#151112] sm:h-8 sm:w-8">
          <svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5 text-[#C82333]"
            fill="currentColor"
          >
            <path d="M12 1.5l1.9 7.6 7.6 1.9-7.6 1.9L12 20.5l-1.9-7.6-7.6-1.9 7.6-1.9L12 1.5z" />
          </svg>
        </div>
      </div>
    </div>
  );
};
