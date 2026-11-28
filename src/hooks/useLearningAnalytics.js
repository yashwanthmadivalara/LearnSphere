import { useEffect, useMemo, useState } from 'react';
import { supabase } from '../lib/supabase';
import { buildLearningAnalytics } from '../utils/analytics';

export function useLearningAnalytics(userId) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(Boolean(userId));
  useEffect(() => {
    if (!supabase || !userId) { setRows([]); setLoading(false); return undefined; }
    let active = true;
    const load = async () => {
      const from = new Date(); from.setDate(from.getDate() - 30);
      const { data } = await supabase.from('learning_activity').select('*').eq('user_id', userId).gte('activity_date', from.toISOString().slice(0, 10)).order('activity_date');
      if (active) { setRows(data || []); setLoading(false); }
    };
    load();
    const channel = supabase.channel(`analytics-${userId}`).on('postgres_changes', { event: '*', schema: 'public', table: 'learning_activity', filter: `user_id=eq.${userId}` }, load).subscribe();
    return () => { active = false; supabase.removeChannel(channel); };
  }, [userId]);
  return useMemo(() => ({ rows, loading, ...buildLearningAnalytics(rows) }), [rows, loading]);
}
