import { afterEach, describe, expect, it } from 'vitest';
import { getQueuedMutationCount, queueMutation } from './offlineQueue';

function installStorage() {
  const values = new Map();
  globalThis.localStorage = {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
}

describe('offline mutation queue', () => {
  afterEach(() => { delete globalThis.localStorage; });

  it('persists queued mutations for a later reconnect', () => {
    installStorage();
    expect(getQueuedMutationCount()).toBe(0);
    queueMutation({ action: 'insert', table: 'study_sessions', payload: { minutes: 25 } });
    expect(getQueuedMutationCount()).toBe(1);
  });
});
