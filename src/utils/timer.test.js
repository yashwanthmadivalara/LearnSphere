import { describe, expect, it } from 'vitest';
import { formatTimer, nextTimerState } from './timer';

describe('pomodoro timer helpers', () => {
  it('formats minutes and seconds consistently', () => {
    expect(formatTimer(1500)).toBe('25:00');
    expect(formatTimer(9)).toBe('00:09');
  });

  it('stops exactly when a session reaches zero', () => {
    expect(nextTimerState(1, true)).toEqual({ seconds: 0, running: false, completed: true });
    expect(nextTimerState(1, false)).toEqual({ seconds: 1, running: false, completed: false });
  });
});
