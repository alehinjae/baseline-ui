import { useState } from 'react'
import { ImageViewer } from 'baseline-ui'
import { LONG_PHRASE, LONG_WORD } from '../../test/long-content'

const paint = (color: string) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000"><rect width="1600" height="1000" fill="${color}"/></svg>`)}`
const images = ['teal', 'tomato', 'gold', 'plum', 'navy', 'olive', 'coral'].map((color) => ({
  src: paint(color),
  alt: color,
}))

export default function ImageViewerStress() {
  const [open, setOpen] = useState(true)
  return (
    <ImageViewer
      images={images}
      title={`${LONG_PHRASE} ${LONG_WORD}`}
      defaultIndex={2}
      open={open}
      onOpenChange={setOpen}
    />
  )
}
