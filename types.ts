export interface GridCellData {
  circleCount: number;  // From Birth Date digits
  hasTriangle: boolean; // From Sum Digits
  hasSquare: boolean;   // From Life Path Number
  hasStar: boolean;     // From Zodiac Number
}

export interface NumerologyResult {
  dateOfBirth: string;
  sum: number;
  lifePathNumber: number;
  gridData: Record<number, GridCellData>;
  calculationString: string;
  zodiac: ZodiacSign;
}

export interface ZodiacSign {
  name: string;
  symbol: string;
  element: string;
  number: number; // Based on the specific mapping provided
}
