export interface ParsedCron {
  minute: Set<number>;
  hour: Set<number>;
  dayOfMonth: Set<number>;
  month: Set<number>;
  dayOfWeek: Set<number>;
  raw: string;
}

interface FieldConfig {
  min: number;
  max: number;
  name: string;
}

const FIELD_CONFIGS: FieldConfig[] = [
  { min: 0, max: 59, name: 'minute' },
  { min: 0, max: 23, name: 'hour' },
  { min: 1, max: 31, name: 'dayOfMonth' },
  { min: 1, max: 12, name: 'month' },
  { min: 0, max: 6, name: 'dayOfWeek' },
];

function expandField(field: string, config: FieldConfig): Set<number> {
  const values = new Set<number>();

  // Handle lists (e.g., "1,3,5")
  const parts = field.split(',');

  for (const part of parts) {
    // Handle step values (e.g., "*/5" or "1-10/2")
    if (part.includes('/')) {
      const [range, stepStr] = part.split('/');
      const step = parseInt(stepStr, 10);
      if (isNaN(step) || step <= 0) throw new Error(`Invalid step: ${stepStr}`);

      let start = config.min;
      let end = config.max;

      if (range !== '*') {
        if (range.includes('-')) {
          const [s, e] = range.split('-').map(Number);
          start = s;
          end = e;
        } else {
          start = parseInt(range, 10);
        }
      }

      for (let i = start; i <= end; i += step) {
        values.add(i);
      }
    }
    // Handle ranges (e.g., "1-5")
    else if (part.includes('-')) {
      const [start, end] = part.split('-').map(Number);
      if (isNaN(start) || isNaN(end)) throw new Error(`Invalid range: ${part}`);
      for (let i = start; i <= end; i++) {
        values.add(i);
      }
    }
    // Handle wildcard
    else if (part === '*') {
      for (let i = config.min; i <= config.max; i++) {
        values.add(i);
      }
    }
    // Handle single number
    else {
      const num = parseInt(part, 10);
      if (isNaN(num)) throw new Error(`Invalid value: ${part}`);
      values.add(num);
    }
  }

  // Validate all values are in range
  for (const v of values) {
    if (v < config.min || v > config.max) {
      throw new Error(
        `Value ${v} out of range [${config.min}-${config.max}] for ${config.name}`
      );
    }
  }

  return values;
}

export function parseCron(expression: string): ParsedCron {
  const trimmed = expression.trim();
  const fields = trimmed.split(/\s+/);

  if (fields.length !== 5) {
    throw new Error(`Expected 5 fields, got ${fields.length}`);
  }

  return {
    minute: expandField(fields[0], FIELD_CONFIGS[0]),
    hour: expandField(fields[1], FIELD_CONFIGS[1]),
    dayOfMonth: expandField(fields[2], FIELD_CONFIGS[2]),
    month: expandField(fields[3], FIELD_CONFIGS[3]),
    dayOfWeek: expandField(fields[4], FIELD_CONFIGS[4]),
    raw: trimmed,
  };
}

export function isValidCron(expression: string): boolean {
  try {
    parseCron(expression);
    return true;
  } catch {
    return false;
  }
}
