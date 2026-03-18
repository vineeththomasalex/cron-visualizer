import { useState, useRef, useEffect } from 'react';

interface CronInputProps {
  value: string;
  onChange: (value: string) => void;
  isValid: boolean;
}

const FIELD_LABELS = ['MIN', 'HOUR', 'DOM', 'MON', 'DOW'];
const FIELD_TOOLTIPS = [
  'Minute (0-59)',
  'Hour (0-23)',
  'Day of Month (1-31)',
  'Month (1-12)',
  'Day of Week (0-6, Sun=0)',
];

export default function CronInput({ value, onChange, isValid }: CronInputProps) {
  const [activeTooltip, setActiveTooltip] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const fields = value.trim().split(/\s+/);

  // Calculate label positions based on field positions in the input
  const [fieldPositions, setFieldPositions] = useState<number[]>([]);

  useEffect(() => {
    if (!inputRef.current) return;
    const input = inputRef.current;
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const style = window.getComputedStyle(input);
    ctx.font = `${style.fontSize} ${style.fontFamily}`;

    const positions: number[] = [];
    let currentPos = 0;
    const parts = value.split(/(\s+)/);

    let fieldIndex = 0;
    for (const part of parts) {
      if (!/^\s+$/.test(part) && fieldIndex < 5) {
        const width = ctx.measureText(part).width;
        positions.push(currentPos + width / 2);
        fieldIndex++;
      }
      currentPos += ctx.measureText(part).width;
    }

    setFieldPositions(positions);
  }, [value]);

  return (
    <div className="cron-input-wrapper">
      <div className="field-labels">
        {FIELD_LABELS.map((label, i) => (
          <span
            key={label}
            className="field-label"
            style={fieldPositions[i] !== undefined ? { left: `${fieldPositions[i]}px` } : undefined}
            onMouseEnter={() => setActiveTooltip(i)}
            onMouseLeave={() => setActiveTooltip(null)}
          >
            {label}
            {activeTooltip === i && (
              <span className="field-tooltip">{FIELD_TOOLTIPS[i]}</span>
            )}
          </span>
        ))}
      </div>
      <div className="input-row">
        <span className="input-prompt">$</span>
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`cron-input ${!isValid && value.trim() ? 'invalid' : ''}`}
          placeholder="*/5 * * * *"
          spellCheck={false}
          autoComplete="off"
        />
      </div>
      {!isValid && value.trim() && (
        <div className="input-error">
          ⚠ Invalid cron expression — expected 5 space-separated fields
        </div>
      )}
      <div className="field-hints">
        {fields.length === 5 && fields.map((f, i) => (
          <span key={i} className="field-hint">{f}</span>
        ))}
      </div>
    </div>
  );
}
