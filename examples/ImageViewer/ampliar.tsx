import { useState } from 'react'
import { Button, ImageViewer } from 'baseline-ui'

// Imagens de exemplo, desenhadas aqui para não depender de arquivo nem da rede.
const paisagem = (ceu: string, morro: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800"><rect width="1200" height="800" fill="${ceu}"/><circle cx="880" cy="230" r="90" fill="#fff" opacity=".8"/><path d="M0 800V520l300-200 260 230 220-150 420 330v70z" fill="${morro}"/></svg>`,
  )}`
const fotos = [
  { src: paisagem('#f9c784', '#7a4b3a'), alt: 'Serra ao amanhecer' },
  { src: paisagem('#8ecae6', '#2d6a4f'), alt: 'Serra ao meio-dia' },
  { src: paisagem('#34406b', '#141a33'), alt: 'Serra à noite' },
]

export default function Ampliar() {
  const [aberto, setAberto] = useState(false)

  return (
    <>
      <Button variant="outline" onClick={() => setAberto(true)}>
        Ver {fotos.length} fotos
      </Button>
      <ImageViewer
        images={fotos}
        title="A serra em três horários"
        open={aberto}
        onOpenChange={setAberto}
      />
    </>
  )
}
