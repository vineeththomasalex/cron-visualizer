import { useState, useMemo } from 'react';
import CronInput from './components/CronInput';
import HumanReadable from './components/HumanReadable';
import NextRuns from './components/NextRuns';
import CalendarView from './components/CalendarView';
import Presets from './components/Presets';
import { parseCron, isValidCron } from './utils/cronParser';
import type { ParsedCron } from './utils/cronParser';
import { describeCron } from './utils/cronDescriber';
import { getNextRuns } from './utils/cronScheduler';
import './App.css';

export default function App() {
  const [expression, setExpression] = useState('*/5 * * * *');

  const isValid = useMemo(() => isValidCron(expression), [expression]);

  const parsed: ParsedCron | null = useMemo(() => {
    if (!isValid) return null;
    try {
      return parseCron(expression);
    } catch {
      return null;
    }
  }, [expression, isValid]);

  const description = useMemo(() => {
    if (!isValid) return '';
    return describeCron(expression);
  }, [expression, isValid]);

  const nextRuns = useMemo(() => {
    if (!parsed) return [];
    return getNextRuns(parsed, 10);
  }, [parsed]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>CRON Visualizer ⏰</h1>
        <p className="subtitle">Parse, visualize, and understand cron expressions</p>
      </header>

      <main className="app-main">
        <section className="input-section">
          <CronInput value={expression} onChange={setExpression} isValid={isValid} />
        </section>

        <HumanReadable description={description} isValid={isValid} />

        <div className="two-column">
          <NextRuns runs={nextRuns} isValid={isValid} />
          <CalendarView parsed={parsed} isValid={isValid} />
        </div>

        <Presets onSelect={setExpression} />
      </main>

      <footer className="app-footer">
        <p>
          Standard 5-field cron: <code>MIN HOUR DOM MON DOW</code> •
          Supports <code>*</code> <code>*/N</code> <code>N-M</code> <code>N,M,O</code>
        </p>
      </footer>
    </div>
  );
}
