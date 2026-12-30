import { defineConfig, type Options } from 'tsup'

// Um arquivo por componente (ADR 0023): num arquivo só, o produto que usa o
// Button carregaria também o Combobox. Cada import relativo continua apontando
// para o arquivo vizinho, em vez de ser copiado para dentro.
const oneFilePerComponent: NonNullable<Options['esbuildPlugins']>[number] = {
  name: 'one-file-per-component',
  setup(build) {
    build.onResolve({ filter: /^\.\.?\// }, ({ path, kind }) =>
      kind === 'import-statement' ? { path: `${path}.js`, external: true } : undefined,
    )
  },
}

export default defineConfig({
  // dois pontos de entrada públicos: o JS (componentes) e o CSS (tokens + estilos),
  // consumidos separadamente — import { Button } from 'baseline-ui' e
  // import 'baseline-ui/styles.css' uma vez no layout raiz.
  entry: [
    'src/index.ts',
    'src/icons.tsx',
    'src/press.ts',
    'src/components/*/*.{ts,tsx}',
    '!src/**/*.{test,stress}.{ts,tsx}',
    'src/styles.css',
  ],
  format: ['esm'],
  dts: { entry: 'src/index.ts' },
  clean: true,
  sourcemap: true,
  esbuildPlugins: [oneFilePerComponent],
  // o próprio Base UI e React ficam de fora do bundle — quem consome já os tem
  external: ['react', 'react-dom', '@base-ui/react'],
})
