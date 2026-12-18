import type { ComponentType } from 'react'

// Um componente só, com todos os exemplos: o Astro não aceita `client:*` num
// componente escolhido em tempo de execução.
const exemplos = import.meta.glob<{ default: ComponentType }>('../../../examples/**/*.tsx', {
  eager: true,
})

export default function Exemplo({ arquivo }: { arquivo: string }) {
  const modulo = exemplos[`../../../${arquivo}`]
  if (!modulo) throw new Error(`exemplo do manifest não encontrado: ${arquivo}`)
  const Conteudo = modulo.default
  return <Conteudo />
}
