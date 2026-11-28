export const REVIEW_QUALITY = { AGAIN: 0, HARD: 1, GOOD: 2, EASY: 3 };

export function scheduleNextReview(revision, quality) {
  const previousEase = Number(revision.easeFactor || 2.5);
  const previousInterval = Number(revision.intervalDays || 0);
  const previousRepetitions = Number(revision.repetitions || 0);
  let easeFactor = previousEase;
  let intervalDays = previousInterval;
  let repetitions = previousRepetitions;

  if (quality === REVIEW_QUALITY.AGAIN) {
    intervalDays = 1;
    repetitions = 0;
    easeFactor = Math.max(1.3, previousEase - 0.2);
  } else {
    if (quality === REVIEW_QUALITY.HARD) easeFactor = Math.max(1.3, previousEase - 0.15);
    if (quality === REVIEW_QUALITY.EASY) easeFactor += 0.15;
    repetitions += 1;
    if (repetitions === 1) intervalDays = 1;
    else if (repetitions === 2) intervalDays = 3;
    else intervalDays = Math.max(1, Math.round(previousInterval * easeFactor));
    if (quality === REVIEW_QUALITY.HARD) intervalDays = Math.max(1, Math.round(intervalDays * 0.8));
    if (quality === REVIEW_QUALITY.EASY) intervalDays = Math.max(1, Math.round(intervalDays * 1.3));
  }
  const next = new Date();
  next.setDate(next.getDate() + intervalDays);
  return { intervalDays, repetitions, easeFactor: Number(easeFactor.toFixed(2)), nextReviewAt: next.toISOString(), status: 'Due' };
}
