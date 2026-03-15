// Band score conversion tables
export const listeningBandTable: Record<number, number> = {
  40: 9, 39: 9, 38: 8.5, 37: 8.5, 36: 8, 35: 8, 34: 7.5, 33: 7.5,
  32: 7, 31: 7, 30: 6.5, 29: 6.5, 28: 6.5, 27: 6, 26: 6, 25: 6,
  24: 5.5, 23: 5.5, 22: 5.5, 21: 5, 20: 5, 19: 5, 18: 4.5, 17: 4.5,
  16: 4, 15: 4, 14: 4, 13: 3.5, 12: 3.5, 11: 3, 10: 3, 9: 3,
  8: 2.5, 7: 2.5, 6: 2, 5: 2, 4: 1.5, 3: 1.5, 2: 1, 1: 1, 0: 0,
};

export const readingBandTable: Record<number, number> = {
  40: 9, 39: 9, 38: 8.5, 37: 8.5, 36: 8, 35: 8, 34: 7.5, 33: 7,
  32: 7, 31: 7, 30: 6.5, 29: 6.5, 28: 6, 27: 6, 26: 6, 25: 5.5,
  24: 5.5, 23: 5.5, 22: 5, 21: 5, 20: 5, 19: 4.5, 18: 4.5, 17: 4,
  16: 4, 15: 3.5, 14: 3.5, 13: 3.5, 12: 3, 11: 3, 10: 3, 9: 2.5,
  8: 2.5, 7: 2, 6: 2, 5: 1.5, 4: 1.5, 3: 1, 2: 1, 1: 1, 0: 0,
};

export const getListeningBand = (correct: number): number => {
  const clamped = Math.max(0, Math.min(40, Math.round(correct)));
  return listeningBandTable[clamped] ?? 0;
};

export const getReadingBand = (correct: number): number => {
  const clamped = Math.max(0, Math.min(40, Math.round(correct)));
  return readingBandTable[clamped] ?? 0;
};

export const getOverallBand = (listening: number, reading: number, writing: number, speaking: number): number => {
  const avg = (listening + reading + writing + speaking) / 4;
  return Math.round(avg * 2) / 2; // Round to nearest 0.5
};
