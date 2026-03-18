interface PresetsProps {
  onSelect: (expression: string) => void;
}

const PRESETS = [
  { label: 'Every minute', cron: '* * * * *' },
  { label: 'Every 5 minutes', cron: '*/5 * * * *' },
  { label: 'Every 15 minutes', cron: '*/15 * * * *' },
  { label: 'Every hour', cron: '0 * * * *' },
  { label: 'Every 6 hours', cron: '0 */6 * * *' },
  { label: 'Daily at midnight', cron: '0 0 * * *' },
  { label: 'Daily at 9 AM', cron: '0 9 * * *' },
  { label: 'Weekdays at 9 AM', cron: '0 9 * * 1-5' },
  { label: 'Every Monday', cron: '0 0 * * 1' },
  { label: 'First of month', cron: '0 0 1 * *' },
  { label: 'Every quarter', cron: '0 0 1 1,4,7,10 *' },
  { label: 'Yearly (Jan 1)', cron: '0 0 1 1 *' },
];

export default function Presets({ onSelect }: PresetsProps) {
  return (
    <div className="presets">
      <h3>⚡ Quick Presets</h3>
      <div className="preset-grid">
        {PRESETS.map((preset) => (
          <button
            key={preset.cron}
            className="preset-btn"
            onClick={() => onSelect(preset.cron)}
            title={preset.cron}
          >
            <span className="preset-label">{preset.label}</span>
            <code className="preset-cron">{preset.cron}</code>
          </button>
        ))}
      </div>
    </div>
  );
}
