import { defineConfig } from '@playwright/test'

const porta = 4391
const portaDosCasos = 4392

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
  webServer: [
    // testa o site pronto (`npm run build` antes), não o modo de desenvolvimento
    {
      command: `npx astro preview --port ${porta}`,
      port: porta,
      reuseExistingServer: false,
    },
    // os casos difíceis têm build próprio: não fazem parte do site publicado
    {
      command: `npx astro build --outDir dist-casos && npx astro preview --ignore-lock --outDir dist-casos --port ${portaDosCasos}`,
      env: { CASOS: '1' },
      port: portaDosCasos,
      reuseExistingServer: false,
      timeout: 120_000,
    },
  ],
})
