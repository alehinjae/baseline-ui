import { defineConfig } from '@playwright/test'

const porta = 4391

export default defineConfig({
  testDir: 'tests',
  testMatch: '**/*.e2e.ts',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: 'list',
  use: {
    baseURL: `http://localhost:${porta}`,
    // no computador, o Chrome instalado; no CI, o Chromium do Playwright
    channel: process.env.CI ? undefined : 'chrome',
  },
  // testa o site pronto (`npm run build` antes), não o modo de desenvolvimento
  webServer: {
    command: `npx astro preview --port ${porta}`,
    port: porta,
    reuseExistingServer: false,
  },
})
