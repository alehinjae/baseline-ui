import type { ComponentType } from 'react'

const casos = import.meta.glob<{ default: ComponentType }>(
  '../../../src/components/*/*.stress.tsx',
  { eager: true },
)

export const nomes = Object.keys(casos).map((arquivo) =>
  arquivo.replace(/^.*\/(\w+)\.stress\.tsx$/, '$1'),
)

export default function Caso({ nome }: { nome: string }) {
  const Conteudo = casos[`../../../src/components/${nome}/${nome}.stress.tsx`].default
  return <Conteudo />
}
