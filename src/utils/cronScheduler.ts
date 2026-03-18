import type { ParsedCron } from './cronParser';

function matchesCron(date: Date, cron: ParsedCron): boolean {
  return (
    cron.minute.has(date.getMinutes()) &&
    cron.hour.has(date.getHours()) &&
    cron.dayOfMonth.has(date.getDate()) &&
    cron.month.has(date.getMonth() + 1) &&
    cron.dayOfWeek.has(date.getDay())
  );
}

export function getNextRuns(cron: ParsedCron, count: number, from?: Date): Date[] {
  const runs: Date[] = [];
  const current = from ? new Date(from) : new Date();

  // Start from the next minute
  current.setSeconds(0, 0);
  current.setMinutes(current.getMinutes() + 1);

  // Safety limit to prevent infinite loops
  const maxIterations = 525960; // ~1 year of minutes

  for (let i = 0; i < maxIterations && runs.length < count; i++) {
    if (matchesCron(current, cron)) {
      runs.push(new Date(current));
    }
    current.setMinutes(current.getMinutes() + 1);
  }

  return runs;
}

export interface DayActivity {
  day: number;
  count: number; // Number of times cron fires on this day
  times: string[]; // First few firing times
}

export function getMonthActivity(
  cron: ParsedCron,
  year: number,
  month: number // 0-indexed (JS convention)
): DayActivity[] {
  const cronMonth = month + 1; // cron uses 1-indexed months
  if (!cron.month.has(cronMonth)) return [];

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const activities: DayActivity[] = [];

  for (let day = 1; day <= daysInMonth; day++) {
    if (!cron.dayOfMonth.has(day)) continue;

    const date = new Date(year, month, day);
    if (!cron.dayOfWeek.has(date.getDay())) continue;

    const times: string[] = [];
    let count = 0;

    for (const hour of [...cron.hour].sort((a, b) => a - b)) {
      for (const minute of [...cron.minute].sort((a, b) => a - b)) {
        count++;
        if (times.length < 3) {
          const h = hour % 12 || 12;
          const ampm = hour < 12 ? 'AM' : 'PM';
          const m = minute.toString().padStart(2, '0');
          times.push(`${h}:${m} ${ampm}`);
        }
      }
    }

    if (count > 0) {
      activities.push({ day, count, times });
    }
  }

  return activities;
}
