import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { flushOfflineQueue, getQueuedMutationCount, listenForReconnect } from '../services/offlineQueue';

export function useSyncStatus() {
  const [online, setOnline] = useState(typeof navigator === 'undefined' ? true : navigator.onLine);
  const [queued, setQueued] = useState(getQueuedMutationCount());
  useEffect(() => {
    const onOnline = () => setOnline(true); const onOffline = () => setOnline(false);
    window.addEventListener('online', onOnline); window.addEventListener('offline', onOffline);
    const stop = listenForReconnect(supabase, result => setQueued(result.remaining));
    return () => { window.removeEventListener('online', onOnline); window.removeEventListener('offline', onOffline); stop(); };
  }, []);
  const refresh = async () => { const result = await flushOfflineQueue(supabase); setQueued(result.remaining); return result; };
  return { online, queued, refresh };
}
