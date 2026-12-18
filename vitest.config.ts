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
    // mcp-server/ é Node puro e roda com `node --test` (npm run test:mcp)
    exclude: ['**/node_modules/**', 'mcp-server/**'],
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
