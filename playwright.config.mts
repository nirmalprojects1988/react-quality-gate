import type { PlaywrightTestConfig } from '@playwright/test'

const config: PlaywrightTestConfig = {
  testDir: './tests/e2e',

  timeout: 30_000,
  retries: 0,

  use: {
    baseURL: 'http://localhost:5173',
    headless: true
  },

  webServer: {
    command: 'npm run dev',
    port: 5173,
    reuseExistingServer: true
  }
}

export default config
