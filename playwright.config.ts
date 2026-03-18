import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  use: {
    baseURL: 'http://localhost:4174/cron-visualizer/',
    headless: true,
  },
  webServer: {
    command: 'npm run build && npx vite preview --port 4174',
    port: 4174,
    reuseExistingServer: false,
  },
});
