import react from '@astrojs/react'
import { defineConfig } from 'astro/config'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { traduzirCodigo } from './src/textos/exemplos.ts'

// Páginas com conteúdo difícil (ADR 0017): abrem em /casos/<componente>/ no
// `npm run dev` e nos testes. O `npm run build` que publica não as inclui.
const casosDificeis = {
  name: 'casos-dificeis',
  hooks: {
    'astro:config:setup': ({ command, injectRoute }) => {
      if (command !== 'dev' && !process.env.CASOS) return
      injectRoute({
        pattern: '/casos/[nome]',
        entrypoint: new URL('./tests/casos/pagina.astro', import.meta.url),
      })
    },
  },
}

// `examples/x.tsx?en`: o mesmo exemplo, com os textos em inglês (Spec 0016)
const dicionarioDosExemplos = new URL('./src/textos/exemplos.en.json', import.meta.url)
const exemplosEmIngles = {
  name: 'exemplos-em-ingles',
  enforce: 'pre',
  load(id) {
    const [arquivo, consulta] = id.split('?')
    if (consulta !== 'en' || !/[\\/]examples[\\/].+\.tsx$/.test(arquivo)) return
    this.addWatchFile(fileURLToPath(dicionarioDosExemplos))
    const dicionario = JSON.parse(readFileSync(dicionarioDosExemplos, 'utf8'))
    return traduzirCodigo(readFileSync(arquivo, 'utf8'), dicionario)
  },
}

export default defineConfig({
  integrations: [react(), casosDificeis],
  devToolbar: { enabled: false },
  vite: {
    plugins: [exemplosEmIngles],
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
