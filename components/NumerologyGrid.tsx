import React from 'react';
import GridCell from './GridCell';
import { GridCellData } from '../types';

interface NumerologyGridProps {
  gridData: Record<number, GridCellData>;
}

const NumerologyGrid: React.FC<NumerologyGridProps> = ({ gridData }) => {
  // Standard Layout:
  // User SPECIFIED: "Row 1: 1,2,3 | Row 2: 4,5,6 | Row 3: 7,8,9"
  const gridLayout = [
    1, 2, 3,
    4, 5, 6,
    7, 8, 9
  ];

  return (
    <div className="relative p-4 w-full flex justify-center">
        <div className="grid grid-cols-3 gap-3 w-full max-w-3xl border-[6px] border-double border-amber-800/60 shadow-2xl shadow-black bg-mystic-950 p-3 rounded-xl">
        {gridLayout.map((num, index) => (
            <GridCell 
              key={num} 
              number={num} 
              data={gridData[num]} 
              delay={index * 0.05} 
            />
        ))}
        </div>
    </div>
  );
};

export default NumerologyGrid;