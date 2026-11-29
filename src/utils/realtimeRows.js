export function mapRealtimeRow(table, row) {
  if (table === 'courses') return { ...row, color: row.color || '#796cf6', modules: row.modules || 0, topics: row.topics || 0, scheduleDays: row.schedule_days || '', scheduleStart: row.schedule_start || '', scheduleEnd: row.schedule_end || '' };
  if (table === 'notes') return { id: row.id, title: row.title, body: typeof row.body === 'string' ? row.body : (row.body?.text || ''), course: row.course_id || 'Personal', tag: row.tags?.[0] || 'Personal Notes', moduleTitle: row.module_title || '', topicTitle: row.topic_title || '', updated: row.updated_at || 'Just now', pinned: row.pinned };
  if (table === 'daily_tasks') return { id: row.id, title: row.title, course: row.course_id || 'Personal learning', due: row.due_at || 'Today', type: row.type || 'Goal', done: row.completed };
  if (table === 'resources') return { id: row.id, name: row.name, size: row.size_bytes ? `${Math.round(row.size_bytes / 1024)} KB` : 'File', type: row.mime_type || 'File', date: row.created_at || 'Just now', storagePath: row.storage_path };
  if (table === 'practice_tasks') return { id: row.id, title: row.title, course: row.course_id || 'Personal', status: row.status || 'Not Started', attempts: row.attempts || 0, submitted: row.submitted_count || 0, leetcodeLink: row.leetcode_link || '' };
  if (table === 'revision_schedule') return { id: row.id, title: row.title, course: row.course_id || 'Personal', date: row.review_date, dueAt: row.due_at, reminderMinutes: row.reminder_minutes || 10, repeatMinutes: row.repeat_minutes || 10, notifyEnabled: row.notify_enabled !== false, history: row.history || [], status: row.status || 'Due' };
  return row;
}
