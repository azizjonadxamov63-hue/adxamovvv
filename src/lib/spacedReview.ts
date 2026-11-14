export interface ReviewState { interval: number; due: number; reviews: number; correct: number }
export function scheduleReview(previous: ReviewState | undefined, known: boolean, now = Date.now()): ReviewState {
  const interval = known ? Math.min(30, previous?.interval ? previous.interval * 2 : 1) : 0;
  return { interval, due: now + (known ? interval * 86400000 : 600000), reviews: (previous?.reviews ?? 0) + 1, correct: (previous?.correct ?? 0) + Number(known) };
}