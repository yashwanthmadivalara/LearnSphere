const transientCodes = new Set(['408', '425', '429', '500', '502', '503', '504', 'PGRST301']);

export function isRetryableError(error) {
  if (!error) return false;
  const status = String(error.status || error.code || '');
  return transientCodes.has(status) || /network|timeout|fetch/i.test(error.message || '');
}

export async function withRetry(operation, { retries = 2, delayMs = 250 } = {}) {
  let last;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      last = await operation(attempt);
      if (!last?.error || !isRetryableError(last.error) || attempt === retries) return last;
    } catch (error) {
      last = { data: null, error };
      if (!isRetryableError(error) || attempt === retries) return last;
    }
    await new Promise(resolve => setTimeout(resolve, delayMs * (attempt + 1)));
  }
  return last;
}
