import { describe, expect, it } from 'vitest';
import { buildLearningAnalytics } from './analytics';

describe('learning analytics', () => {
  it('aggregates minutes and topics without losing duplicate course rows', () => {
    const result = buildLearningAnalytics([
      { activity_date: '2026-11-28', minutes: 30, topics_completed: 2 },
      { activity_date: '2026-11-28', minutes: 15, topics_completed: 1 }
    ], new Date('2026-11-28T12:00:00Z'));
    expect(result.totalMinutes).toBe(45);
    expect(result.totalTopics).toBe(3);
    expect(result.streak).toBe(1);
  });

  it('calculates current and longest streaks independently', () => {
    const rows = ['2026-11-24', '2026-11-25', '2026-11-27', '2026-11-28'].map(activity_date => ({ activity_date, minutes: 20 }));
    const result = buildLearningAnalytics(rows, new Date('2026-11-28T12:00:00Z'));
    expect(result.streak).toBe(2);
    expect(result.longestStreak).toBe(2);
  });
});
