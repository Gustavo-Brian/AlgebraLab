import { defineConfig } from '@playwright/test';

const demo = process.env.DEMO_URL;
const baseURL = demo || 'http://127.0.0.1:4173/';
export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.js',
  workers: 2,
  retries: 0,
  timeout: 60000,
  use: { baseURL, reducedMotion: 'reduce' },
  projects: ['chromium', 'firefox'].map(browserName => ({
    name: browserName, use: { browserName },
  })),
  webServer: demo ? undefined : { command: 'node tests/serve.js', url: baseURL },
});
