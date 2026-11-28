import { supabase } from '../lib/supabase';
import { queueMutation } from './offlineQueue';
import { withRetry } from './retry';

export async function recordLearningActivity({ userId, courseId = null, minutes = 0, topicsCompleted = 0, activityDate = new Date() }) {
  if (!supabase || !userId) return { data: null, error: null };
  const date = new Date(activityDate).toISOString().slice(0, 10);
  const { data: existing } = await supabase.from('learning_activity').select('id, minutes, topics_completed').eq('user_id', userId).eq('activity_date', date).maybeSingle();
  const payload = { user_id: userId, course_id: courseId, activity_date: date, minutes: (existing?.minutes || 0) + minutes, topics_completed: (existing?.topics_completed || 0) + topicsCompleted };
  const result = await withRetry(() => existing ? supabase.from('learning_activity').update(payload).eq('id', existing.id).select().single() : supabase.from('learning_activity').insert(payload).select().single());
  if (result.error && !navigator.onLine) queueMutation({ table: 'learning_activity', action: 'upsert', payload, options: { onConflict: 'user_id,activity_date' } });
  return result;
}

export async function recordStudySession({ userId, courseId = null, startedAt, endedAt, minutes, kind = 'study' }) {
  if (!supabase || !userId) return { data: null, error: null };
  const payload = { user_id: userId, course_id: courseId, started_at: startedAt, ended_at: endedAt, minutes, kind };
  const result = await withRetry(() => supabase.from('study_sessions').insert(payload).select().single());
  if (result.error && !navigator.onLine) queueMutation({ table: 'study_sessions', action: 'insert', payload });
  return result;
}
