const QUEUE_KEY = 'learnsphere:offline-mutations';

function readQueue() {
  try { return JSON.parse(localStorage.getItem(QUEUE_KEY) || '[]'); } catch { return []; }
}

function writeQueue(queue) { localStorage.setItem(QUEUE_KEY, JSON.stringify(queue)); }

export function queueMutation(mutation) {
  const queue = readQueue();
  queue.push({ ...mutation, id: `${Date.now()}-${Math.random()}`, queuedAt: new Date().toISOString() });
  writeQueue(queue);
  return queue.length;
}

export function getQueuedMutationCount() { return readQueue().length; }

export async function flushOfflineQueue(supabase) {
  if (!supabase || !navigator.onLine) return { flushed: 0, remaining: getQueuedMutationCount() };
  const queue = readQueue(); let flushed = 0; const remaining = [];
  for (const mutation of queue) {
    let result;
    if (mutation.action === 'upsert') result = await supabase.from(mutation.table).upsert(mutation.payload, mutation.options || {});
    else if (mutation.action === 'insert') result = await supabase.from(mutation.table).insert(mutation.payload);
    if (result?.error) remaining.push(mutation); else flushed += 1;
  }
  writeQueue(remaining);
  return { flushed, remaining: remaining.length };
}

export function listenForReconnect(supabase, onFlush = () => {}) {
  const flush = async () => onFlush(await flushOfflineQueue(supabase));
  window.addEventListener('online', flush);
  if (navigator.onLine) flush();
  return () => window.removeEventListener('online', flush);
}
