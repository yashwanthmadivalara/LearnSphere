import { describe, expect, it } from 'vitest';
import { REVIEW_QUALITY, scheduleNextReview } from './spacedRepetition';

describe('scheduleNextReview', () => {
  it('starts a good review at one day', () => {
    const result = scheduleNextReview({ intervalDays: 0, repetitions: 0, easeFactor: 2.5 }, REVIEW_QUALITY.GOOD);
    expect(result.intervalDays).toBe(1);
    expect(result.repetitions).toBe(1);
  });
  it('resets failed reviews and lowers ease', () => {
    const result = scheduleNextReview({ intervalDays: 14, repetitions: 4, easeFactor: 2.5 }, REVIEW_QUALITY.AGAIN);
    expect(result.intervalDays).toBe(1);
    expect(result.repetitions).toBe(0);
    expect(result.easeFactor).toBe(2.3);
  });
  it('gives easy reviews a longer interval', () => {
    const result = scheduleNextReview({ intervalDays: 7, repetitions: 3, easeFactor: 2.5 }, REVIEW_QUALITY.EASY);
    expect(result.intervalDays).toBeGreaterThan(7);
  });
});
