# CRON Visualizer ⏰

An interactive cron expression visualizer that parses, describes, and renders cron schedules with a calendar heatmap — all in the browser with zero backend.

🌐 **[Live Demo](https://vineeththomasalex.github.io/cron-visualizer/)**

![Screenshot](screenshot.png)

## Features

- **Live parsing** — Edit a cron expression and see results update instantly
- **Plain English descriptions** — Translates cron syntax into human-readable text
- **Next 10 runs** — Shows upcoming execution times with relative timestamps
- **Calendar heatmap** — Monthly view with intensity shading based on execution frequency
- **Quick presets** — One-click buttons for common schedules (every 5 min, daily at 9 AM, weekdays, etc.)
- **Validation** — Inline error messages for invalid expressions
- **Custom cron parser** — No external cron libraries; parsing, description, and scheduling are all hand-written

## Tech Stack

- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) 8
- Custom cron parser, describer, and scheduler (no third-party cron libs)
- [Playwright](https://playwright.dev/) for end-to-end testing

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Testing

```bash
# Install Playwright browsers (first time only)
npx playwright install chromium

# Run all tests
npx playwright test
```

## Cron Syntax Reference

```
┌───────────── minute (0-59)
│ ┌───────────── hour (0-23)
│ │ ┌───────────── day of month (1-31)
│ │ │ ┌───────────── month (1-12)
│ │ │ │ ┌───────────── day of week (0-6, Sun=0)
│ │ │ │ │
* * * * *
```

Supports `*`, `*/N` (step), `N-M` (range), and `N,M,O` (list).

## License

MIT
