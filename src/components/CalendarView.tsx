import { useState } from 'react';
import type { ParsedCron } from '../utils/cronParser';
import { getMonthActivity } from '../utils/cronScheduler';
import type { DayActivity } from '../utils/cronScheduler';

interface CalendarViewProps {
  parsed: ParsedCron | null;
  isValid: boolean;
}

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const DOW_HEADERS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function CalendarView({ parsed, isValid }: CalendarViewProps) {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());
  const [hoveredDay, setHoveredDay] = useState<DayActivity | null>(null);

  if (!isValid || !parsed) return null;

  const activities = getMonthActivity(parsed, year, month);
  const activityMap = new Map(activities.map((a) => [a.day, a]));

  // Calendar grid calculation
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();

  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  const maxCount = Math.max(...activities.map((a) => a.count), 1);

  function getIntensityClass(count: number): string {
    const ratio = count / maxCount;
    if (ratio > 0.75) return 'intensity-high';
    if (ratio > 0.5) return 'intensity-medium';
    if (ratio > 0.25) return 'intensity-low';
    return 'intensity-minimal';
  }

  function prevMonth() {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
  }

  function nextMonth() {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
  }

  const isToday = (day: number) =>
    day === today.getDate() && month === today.getMonth() && year === today.getFullYear();

  return (
    <div className="calendar-view">
      <h3>📅 Calendar View</h3>
      <div className="calendar-nav">
        <button onClick={prevMonth} className="nav-btn">◀</button>
        <span className="calendar-title">{MONTH_NAMES[month]} {year}</span>
        <button onClick={nextMonth} className="nav-btn">▶</button>
      </div>
      <div className="calendar-grid">
        {DOW_HEADERS.map((d) => (
          <div key={d} className="calendar-header">{d}</div>
        ))}
        {cells.map((day, i) => {
          const activity = day ? activityMap.get(day) : undefined;
          return (
            <div
              key={i}
              className={[
                'calendar-cell',
                day ? '' : 'empty',
                activity ? `active ${getIntensityClass(activity.count)}` : '',
                day && isToday(day) ? 'today' : '',
              ].join(' ')}
              onMouseEnter={() => activity && setHoveredDay(activity)}
              onMouseLeave={() => setHoveredDay(null)}
            >
              {day && (
                <>
                  <span className="day-number">{day}</span>
                  {activity && (
                    <span className="fire-count">
                      {activity.count > 99 ? '99+' : activity.count}
                    </span>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>
      {hoveredDay && (
        <div className="calendar-tooltip">
          <strong>Day {hoveredDay.day}</strong> — {hoveredDay.count} execution{hoveredDay.count !== 1 ? 's' : ''}
          <div className="tooltip-times">
            {hoveredDay.times.map((t, i) => (
              <span key={i}>{t}</span>
            ))}
            {hoveredDay.count > 3 && <span>...and {hoveredDay.count - 3} more</span>}
          </div>
        </div>
      )}
      <div className="calendar-legend">
        <span>Less</span>
        <span className="legend-box intensity-minimal" />
        <span className="legend-box intensity-low" />
        <span className="legend-box intensity-medium" />
        <span className="legend-box intensity-high" />
        <span>More</span>
      </div>
    </div>
  );
}
