export function formatTimer(seconds) {
  const safe = Math.max(0, Math.floor(seconds));
  return `${String(Math.floor(safe / 60)).padStart(2, '0')}:${String(safe % 60).padStart(2, '0')}`;
}

export function nextTimerState(seconds, running) {
  if (!running || seconds <= 0) return { seconds: Math.max(0, seconds), running: false, completed: false };
  const next = seconds - 1;
  return { seconds: next, running: next > 0, completed: next === 0 };
}
