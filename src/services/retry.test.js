import { describe, expect, it } from 'vitest';
import { isRetryableError, withRetry } from './retry';

describe('Supabase retry helper', () => {
  it('recognizes transient errors but not validation errors', () => {
    expect(isRetryableError({ status: 503, message: 'Unavailable' })).toBe(true);
    expect(isRetryableError({ status: 400, message: 'Invalid input' })).toBe(false);
  });

  it('retries transient failures and returns the eventual result', async () => {
    let calls = 0;
    const result = await withRetry(async () => { calls += 1; return calls < 2 ? { error: { status: 503, message: 'retry' } } : { data: { ok: true }, error: null }; }, { retries: 2, delayMs: 0 });
    expect(calls).toBe(2);
    expect(result.data.ok).toBe(true);
  });
});
