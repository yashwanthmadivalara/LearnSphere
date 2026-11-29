import { describe, expect, it } from 'vitest';
import { mapRealtimeRow } from './realtimeRows';

describe('mapRealtimeRow', () => {
  it('normalizes database course fields for the workspace model', () => {
    expect(mapRealtimeRow('courses', {
      id: 'course-1',
      name: 'SQL',
      schedule_days: ['Mon'],
      schedule_start: '09:00',
      schedule_end: '10:00'
    })).toMatchObject({ id: 'course-1', scheduleDays: ['Mon'], scheduleStart: '09:00', scheduleEnd: '10:00', modules: 0, topics: 0 });
  });

  it('normalizes nested note bodies and tags', () => {
    expect(mapRealtimeRow('notes', {
      id: 'note-1',
      title: 'Joins',
      body: { text: 'INNER JOIN' },
      tags: ['SQL'],
      course_id: 'course-1',
      updated_at: '2026-11-29T10:00:00Z',
      pinned: true
    })).toEqual(expect.objectContaining({ id: 'note-1', body: 'INNER JOIN', tag: 'SQL', course: 'course-1', pinned: true }));
  });

  it('preserves unknown rows for forward compatibility', () => {
    const row = { id: 'future-1', value: 42 };
    expect(mapRealtimeRow('future_table', row)).toBe(row);
  });
});
