import React from 'react';
import { motion, Variants } from 'framer-motion';
import { GridCellData } from '../types';

interface GridCellProps {
  number: number;
  data: GridCellData;
  delay: number;
}

const GridCell: React.FC<GridCellProps> = ({ number, data, delay }) => {
  const { circleCount, hasTriangle, hasSquare, hasStar } = data;
  const isActive = circleCount > 0 || hasTriangle || hasSquare || hasStar;

  const draw: Variants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { type: "spring", duration: 1.5, bounce: 0, delay: delay },
        opacity: { duration: 0.2, delay: delay }
      }
    }
  };

  const pop: Variants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { type: "spring", bounce: 0.5, delay: delay + 0.3 }
    }
  };

  return (
    <div className={`
      relative w-full aspect-square border-2 border-amber-900/30 flex items-center justify-center
      bg-mystic-950/40 backdrop-blur-sm transition-all duration-500 overflow-hidden rounded-md
      ${isActive ? 'shadow-[inset_0_0_20px_rgba(251,191,36,0.08)]' : 'opacity-40'}
    `}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full p-1 pointer-events-none">
        
        {/* Layer 1: Square (Life Path) - Bold Square */}
        {hasSquare && (
          <motion.rect 
            x="10" y="10" width="80" height="80" 
            rx="4"
            stroke="#fbbf24" // Gold
            strokeWidth="5" 
            fill="none" 
            variants={draw} initial="hidden" animate="visible" 
            className="drop-shadow-[0_0_5px_rgba(251,191,36,0.5)]"
          />
        )}

        {/* Layer 2: Circles (Birth Date Digits) - Red Circles */}
        {Array.from({ length: circleCount }).map((_, i) => {
            // Concentric circles: 42, 34, 26...
            const radius = 42 - (i * 8); 
            if (radius <= 0) return null; 
            return (
                <motion.circle 
                    key={`circle-${i}`}
                    cx="50" cy="50" r={radius} 
                    stroke="#ef4444" // Red
                    strokeWidth="2.5" 
                    fill="none" 
                    variants={draw} initial="hidden" animate="visible" 
                />
            );
        })}

        {/* Layer 3: Triangle (Total Sum) - Green Triangle */}
        {hasTriangle && (
          <motion.polygon 
            points="50,15 85,80 15,80" 
            stroke="#22c55e" // Green
            strokeWidth="3" 
            fill="none" 
            variants={draw} initial="hidden" animate="visible" 
          />
        )}

        {/* Layer 4: Star (Zodiac) - Yellow Star */}
        {hasStar && (
          <motion.polygon 
            points="50,12 61,39 92,39 67,57 76,86 50,70 24,86 33,57 8,39 39,39" 
            stroke="#fcd34d" // Bright Yellow
            strokeWidth="2.5" 
            fill="rgba(251, 191, 36, 0.1)" 
            variants={pop} initial="hidden" animate="visible" 
            className="drop-shadow-[0_0_8px_rgba(252,211,77,0.8)]"
          />
        )}
      </svg>

      {/* The Number */}
      <span className={`
        relative z-10 font-serif font-bold text-6xl md:text-7xl lg:text-8xl
        ${isActive ? 'text-amber-100 drop-shadow-[0_0_4px_rgba(0,0,0,0.8)]' : 'text-slate-700'}
      `}>
        {number}
      </span>
    </div>
  );
};

export default GridCell;