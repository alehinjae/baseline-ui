import react from '@astrojs/react'
import { defineConfig } from 'astro/config'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  integrations: [react()],
  devToolbar: { enabled: false },
  vite: {
    // `npm run dev` só entrega arquivos de site/, e os exemplos estão na raiz
    server: { fs: { allow: [fileURLToPath(new URL('..', import.meta.url))] } },
    resolve: {
      // src/ e examples/ ficam fora de site/: sem isto, usariam o React da raiz
      dedupe: ['react', 'react-dom', '@base-ui/react'],
      // o site mostra o código atual, não a última versão publicada
      alias: [
        {
          find: /^baseline-ui$/,
          replacement: fileURLToPath(new URL('../src/index.ts', import.meta.url)),
        },
      ],
    },
  },
})
