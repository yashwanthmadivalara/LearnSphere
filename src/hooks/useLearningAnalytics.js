import { useEffect, useMemo, useState } from 'react';
import { supabase } from '../lib/supabase';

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
  return useMemo(() => {
    const totalMinutes = rows.reduce((sum, row) => sum + (row.minutes || 0), 0);
    const totalTopics = rows.reduce((sum, row) => sum + (row.topics_completed || 0), 0);
    const activeDays = new Set(rows.filter(row => row.minutes > 0).map(row => row.activity_date));
    let streak = 0; const cursor = new Date();
    while (activeDays.has(cursor.toISOString().slice(0, 10))) { streak += 1; cursor.setDate(cursor.getDate() - 1); }
    let longestStreak = 0; let running = 0;
    const sortedDays = [...activeDays].sort();
    sortedDays.forEach((day, index) => { const previous = sortedDays[index - 1]; const gap = previous ? (new Date(`${day}T00:00:00`) - new Date(`${previous}T00:00:00`)) / 86400000 : 1; running = gap === 1 ? running + 1 : 1; longestStreak = Math.max(longestStreak, running); });
    const daily = Array.from({ length: 30 }, (_, index) => { const date = new Date(); date.setDate(date.getDate() - (29 - index)); const key = date.toISOString().slice(0, 10); const row = rows.find(item => item.activity_date === key); return { date: key.slice(5), minutes: row?.minutes || 0, topics: row?.topics_completed || 0 }; });
    return { rows, loading, totalMinutes, totalTopics, streak, longestStreak, daily, activeDays };
  }, [rows, loading]);
}
