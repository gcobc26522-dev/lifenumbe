import { NumerologyResult, ZodiacSign, GridCellData } from '../types';

/**
 * Calculates the sum of digits in a string.
 */
const sumDigits = (str: string): number => {
  return str.split('').reduce((acc, char) => {
    const num = parseInt(char, 10);
    return isNaN(num) ? acc : acc + num;
  }, 0);
};

/**
 * Reduces a number to a single digit.
 */
const reduceToSingleDigit = (num: number): number => {
  let current = num;
  while (current > 9) {
    current = sumDigits(current.toString());
  }
  return current;
};

/**
 * Custom Zodiac Mapping based on user requirements.
 */
export const getZodiacSign = (month: number, day: number): ZodiacSign => {
  // Mapping logic provided by user
  // Capricorn (1), Aquarius (2), Pisces (3), Aries (3), Taurus (2), Gemini (3)
  // Cancer (4), Leo (5), Virgo (6), Libra (7), Scorpio (8), Sagittarius (9)

  let sign = '';
  let symbol = '';
  let element = '';
  let number = 0;

  if ((month === 1 && day <= 19) || (month === 12 && day >= 22)) {
    sign = '魔羯座'; symbol = '♑'; element = '土象'; number = 1;
  } else if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) {
    sign = '水瓶座'; symbol = '♒'; element = '風象'; number = 2;
  } else if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) {
    sign = '雙魚座'; symbol = '♓'; element = '水象'; number = 3;
  } else if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) {
    sign = '牡羊座'; symbol = '♈'; element = '火象'; number = 3;
  } else if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) {
    sign = '金牛座'; symbol = '♉'; element = '土象'; number = 2;
  } else if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) {
    sign = '雙子座'; symbol = '♊'; element = '風象'; number = 3;
  } else if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) {
    sign = '巨蟹座'; symbol = '♋'; element = '水象'; number = 4;
  } else if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) {
    sign = '獅子座'; symbol = '♌'; element = '火象'; number = 5;
  } else if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) {
    sign = '處女座'; symbol = '♍'; element = '土象'; number = 6;
  } else if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) {
    sign = '天秤座'; symbol = '♎'; element = '風象'; number = 7;
  } else if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) {
    sign = '天蠍座'; symbol = '♏'; element = '水象'; number = 8;
  } else if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) {
    sign = '射手座'; symbol = '♐'; element = '火象'; number = 9;
  }

  return { name: sign, symbol, element, number };
};

export const calculateNumerology = (dateString: string): NumerologyResult | null => {
  // dateString format: YYYYMMDD or YYYY-MM-DD
  const cleanDate = dateString.replace(/-/g, '').replace(/\D/g, '');
  if (cleanDate.length !== 8) return null;

  // Extract using substring on the clean 8-digit string
  const year = parseInt(cleanDate.substring(0, 4));
  const month = parseInt(cleanDate.substring(4, 6));
  const day = parseInt(cleanDate.substring(6, 8));

  // Basic validation
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;

  // 1. Summation
  const totalSum = sumDigits(cleanDate);

  // 2. Reduction (Life Path)
  const lifePath = reduceToSingleDigit(totalSum);

  // 3. Zodiac
  const zodiac = getZodiacSign(month, day);

  // 4. Build Grid Data (1-9)
  const gridData: Record<number, GridCellData> = {};
  for (let i = 1; i <= 9; i++) {
    gridData[i] = {
      circleCount: 0,
      hasTriangle: false,
      hasSquare: false,
      hasStar: false
    };
  }

  // Rule A: Circles (Birth Date Digits)
  cleanDate.split('').forEach(char => {
    const digit = parseInt(char);
    if (digit >= 1 && digit <= 9) {
      gridData[digit].circleCount += 1;
    }
  });

  // Rule B: Triangle (Total Sum Digits)
  // e.g., 41 -> Triangle on 4 and 1
  totalSum.toString().split('').forEach(char => {
    const digit = parseInt(char);
    if (digit >= 1 && digit <= 9) {
      gridData[digit].hasTriangle = true;
    }
  });

  // Rule C: Square (Life Path Number)
  if (lifePath >= 1 && lifePath <= 9) {
    gridData[lifePath].hasSquare = true;
  }

  // Rule D: Star (Zodiac Number)
  if (zodiac.number >= 1 && zodiac.number <= 9) {
    gridData[zodiac.number].hasStar = true;
  }

  return {
    dateOfBirth: cleanDate,
    sum: totalSum,
    lifePathNumber: lifePath,
    gridData,
    calculationString: `${cleanDate} : ${totalSum} / ${lifePath}`,
    zodiac
  };
};