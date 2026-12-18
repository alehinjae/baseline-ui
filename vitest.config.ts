import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  resolve: {
    // examples/ importa 'baseline-ui' como um consumidor faria; aqui o nome
    // aponta pro código-fonte (regex exata: não captura 'baseline-ui/styles.css')
    alias: [
      {
        find: /^baseline-ui$/,
        replacement: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
      },
    ],
  },
  test: {
    // mcp-server/ e scripts/ são Node puro e rodam com `node --test`
    // (npm run test:mcp e npm run test:scripts)
    exclude: ['**/node_modules/**', 'mcp-server/**', 'scripts/**'],
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: true,
    coverage: {
      provider: 'v8',
      include: ['src/components/**/*.tsx'],
      exclude: ['src/components/**/*.{test,stress}.tsx'],
    },
  },
})
