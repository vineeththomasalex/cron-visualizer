interface NextRunsProps {
  runs: Date[];
  isValid: boolean;
}

function formatDate(date: Date): string {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];

  const dow = days[date.getDay()];
  const month = months[date.getMonth()];
  const day = date.getDate();
  const year = date.getFullYear();
  const h = date.getHours() % 12 || 12;
  const m = date.getMinutes().toString().padStart(2, '0');
  const ampm = date.getHours() < 12 ? 'AM' : 'PM';

  return `${dow}, ${month} ${day}, ${year} at ${h}:${m} ${ampm}`;
}

function getRelativeTime(date: Date): string {
  const now = new Date();
  const diffMs = date.getTime() - now.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 60) return `in ${diffMins} min`;
  if (diffHours < 24) return `in ${diffHours}h ${diffMins % 60}m`;
  if (diffDays < 30) return `in ${diffDays}d`;
  return `in ${Math.floor(diffDays / 30)}mo`;
}

export default function NextRuns({ runs, isValid }: NextRunsProps) {
  if (!isValid || runs.length === 0) return null;

  return (
    <div className="next-runs">
      <h3>🕐 Next 10 Runs</h3>
      <ol className="runs-list">
        {runs.map((run, i) => (
          <li key={i} className="run-item">
            <span className="run-date">{formatDate(run)}</span>
            <span className="run-relative">{getRelativeTime(run)}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
