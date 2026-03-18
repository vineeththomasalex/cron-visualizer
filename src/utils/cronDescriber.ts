import { parseCron } from './cronParser';
import type { ParsedCron } from './cronParser';

const MONTH_NAMES = [
  '', 'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const DOW_NAMES = [
  'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday',
];

function describeField(
  allValues: Set<number>,
  names?: string[]
): string {
  const sorted = [...allValues].sort((a, b) => a - b);
  if (names) {
    return sorted.map((v) => names[v]).join(', ');
  }
  return sorted.join(', ');
}

function isFullRange(values: Set<number>, min: number, max: number): boolean {
  if (values.size !== max - min + 1) return false;
  for (let i = min; i <= max; i++) {
    if (!values.has(i)) return false;
  }
  return true;
}

function formatTime(hour: number, minute: number): string {
  const h = hour % 12 || 12;
  const ampm = hour < 12 ? 'AM' : 'PM';
  const m = minute.toString().padStart(2, '0');
  return `${h}:${m} ${ampm}`;
}

export function describeCron(expression: string): string {
  const fields = expression.trim().split(/\s+/);
  if (fields.length !== 5) return 'Invalid cron expression';

  const [minField, hourField, , ,] = fields;

  let parsed: ParsedCron;
  try {
    parsed = parseCron(expression);
  } catch {
    return 'Invalid cron expression';
  }

  const { minute, hour, dayOfMonth, month, dayOfWeek } = parsed;

  const parts: string[] = [];

  const everyMinute = isFullRange(minute, 0, 59);
  const everyHour = isFullRange(hour, 0, 23);
  const everyDom = isFullRange(dayOfMonth, 1, 31);
  const everyMonth = isFullRange(month, 1, 12);
  const everyDow = isFullRange(dayOfWeek, 0, 6);

  // Handle step patterns for cleaner descriptions
  if (minField.startsWith('*/')) {
    const step = parseInt(minField.split('/')[1], 10);
    parts.push(`Every ${step} minutes`);
  } else if (everyMinute) {
    parts.push('Every minute');
  } else if (minute.size === 1) {
    const min = [...minute][0];
    if (min === 0) {
      // Will be described with hour
    } else {
      parts.push(`At minute ${min}`);
    }
  } else {
    parts.push(`At minutes ${describeField(minute)}`);
  }

  // Hour description
  if (hourField.startsWith('*/')) {
    const step = parseInt(hourField.split('/')[1], 10);
    parts.push(`every ${step} hours`);
  } else if (!everyHour) {
    if (hour.size === 1 && minute.size === 1) {
      const h = [...hour][0];
      const m = [...minute][0];
      if (parts.length > 0 && parts[0].startsWith('At minute') || (m === 0 && parts.length === 0)) {
        parts.length = 0;
        parts.push(`At ${formatTime(h, m)}`);
      } else {
        parts.push(`past hour ${describeField(hour)}`);
      }
    } else {
      parts.push(`past hour ${describeField(hour)}`);
    }
  }

  // Day of month
  if (!everyDom) {
    parts.push(`on day ${describeField(dayOfMonth)} of the month`);
  }

  // Month
  if (!everyMonth) {
    parts.push(`in ${describeField(month, MONTH_NAMES)}`);
  }

  // Day of week
  if (!everyDow) {
    parts.push(`on ${describeField(dayOfWeek, DOW_NAMES)}`);
  }

  if (parts.length === 0) {
    return 'Every minute';
  }

  let result = parts.join(', ');
  result = result.charAt(0).toUpperCase() + result.slice(1);
  return result;
}
