// Feelings tracker. PRIVACY: everything here stays in this browser's
// localStorage and is never sent to the server, so it is not collected by us.
// Keep it that way unless the privacy policy and parental consent change.

export const EMOTIONS = [
  { id: 'happy', colour: '#F2C94C', hard: false },
  { id: 'calm', colour: '#7FB8A4', hard: false },
  { id: 'excited', colour: '#F2994A', hard: false },
  { id: 'proud', colour: '#9B8AC4', hard: false },
  { id: 'tired', colour: '#A9B4BC', hard: false },
  { id: 'sad', colour: '#6C8EBF', hard: true },
  { id: 'worried', colour: '#C9A66B', hard: true },
  { id: 'angry', colour: '#D8694A', hard: true },
  { id: 'scared', colour: '#8A6FA8', hard: true },
  { id: 'lonely', colour: '#7D8C99', hard: true },
] as const;

export type EmotionId = (typeof EMOTIONS)[number]['id'];
export type FeelingsLog = Record<string, EmotionId[]>; // 'YYYY-MM-DD' -> feelings
export const MAX_PER_DAY = 3;
const KEEP_DAYS = 60;

const storageKey = (userId: string) => `syn.feelings.${userId}`;
const HARD = new Set<string>(EMOTIONS.filter((e) => e.hard).map((e) => e.id));

/** Local calendar date, so "today" matches the child's own clock. */
export function dayKey(d = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function lastDays(n: number, from = new Date()): Date[] {
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(from);
    d.setDate(d.getDate() - i);
    return d;
  });
}

export function loadFeelings(userId: string): FeelingsLog {
  try {
    const parsed = JSON.parse(localStorage.getItem(storageKey(userId)) ?? '{}');
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveFeelings(userId: string, log: FeelingsLog): void {
  const keep = new Set(lastDays(KEEP_DAYS).map((d) => dayKey(d)));
  const trimmed = Object.fromEntries(Object.entries(log).filter(([k, v]) => keep.has(k) && v.length > 0));
  try { localStorage.setItem(storageKey(userId), JSON.stringify(trimmed)); } catch { /* storage full or blocked */ }
}

export function clearFeelings(userId: string): void {
  try { localStorage.removeItem(storageKey(userId)); } catch { /* storage blocked */ }
}

export const isHard = (id: string) => HARD.has(id);

/** 3 or more of the last 7 days included a hard feeling. */
export function hardPattern(log: FeelingsLog): boolean {
  return lastDays(7).filter((d) => (log[dayKey(d)] ?? []).some(isHard)).length >= 3;
}
