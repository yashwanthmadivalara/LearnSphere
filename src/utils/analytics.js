export function buildLearningAnalytics(rows = [], now = new Date()) {
  const totalMinutes = rows.reduce((sum, row) => sum + Number(row.minutes || 0), 0);
  const totalTopics = rows.reduce((sum, row) => sum + Number(row.topics_completed || 0), 0);
  const activeDays = new Set(rows.filter(row => Number(row.minutes || 0) > 0).map(row => row.activity_date));
  let streak = 0; const cursor = new Date(now);
  while (activeDays.has(cursor.toISOString().slice(0, 10))) { streak += 1; cursor.setDate(cursor.getDate() - 1); }
  let longestStreak = 0; let running = 0;
  const sortedDays = [...activeDays].sort();
  sortedDays.forEach((day, index) => { const previous = sortedDays[index - 1]; const gap = previous ? (new Date(`${day}T00:00:00`) - new Date(`${previous}T00:00:00`)) / 86400000 : 1; running = gap === 1 ? running + 1 : 1; longestStreak = Math.max(longestStreak, running); });
  const daily = Array.from({ length: 30 }, (_, index) => { const date = new Date(now); date.setHours(0, 0, 0, 0); date.setDate(date.getDate() - (29 - index)); const key = date.toISOString().slice(0, 10); const matching = rows.filter(item => item.activity_date === key); return { date: key.slice(5), minutes: matching.reduce((sum, item) => sum + Number(item.minutes || 0), 0), topics: matching.reduce((sum, item) => sum + Number(item.topics_completed || 0), 0) }; });
  return { totalMinutes, totalTopics, streak, longestStreak, daily, activeDays };
}
