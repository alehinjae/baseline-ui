import { useState } from 'react'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { expectNoA11yViolations } from '../../test/a11y'
import { ImageViewer, type ImageViewerProps } from './ImageViewer'

const images = ['Sala', 'Cozinha', 'Varanda'].map((alt, i) => ({ src: `/${i}.jpg`, alt }))

function Example(props: Partial<ImageViewerProps>) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button onClick={() => setOpen(true)}>Ver fotos</button>
      <ImageViewer images={images} title="Reforma" open={open} onOpenChange={setOpen} {...props} />
    </>
  )
}
const open = async () => {
  await userEvent.click(screen.getByRole('button', { name: 'Ver fotos' }))
  return screen.findByRole('dialog', { name: 'Reforma' })
}
const closed = () => waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())

describe('ImageViewer', () => {
  it('abre na imagem pedida, com nome, e Esc devolve o foco', async () => {
    render(<Example defaultIndex={1} />)
    const dialog = await open()
    expect(screen.getByText('2 de 3')).toBeInTheDocument()
    expect(screen.getByAltText('Cozinha')).toBeInTheDocument()
    await waitFor(() => expect(dialog).toContainElement(document.activeElement as HTMLElement))
    await expectNoA11yViolations(dialog)
    await userEvent.keyboard('{Escape}')
    await closed()
    await waitFor(() => expect(screen.getByRole('button', { name: 'Ver fotos' })).toHaveFocus())
  })

  it('anda pelos botões, pelas setas e pelas miniaturas', async () => {
    render(<Example />)
    await open()
    await userEvent.click(screen.getByRole('button', { name: 'Próxima imagem' }))
    expect(screen.getByText('2 de 3')).toBeInTheDocument()
    screen.getByRole('button', { name: 'Fechar' }).focus()
    await userEvent.keyboard('{ArrowRight}')
    expect(screen.getByText('3 de 3')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Imagem 1 de 3' }))
    expect(screen.getByText('1 de 3')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Imagem 1 de 3' })).toHaveAttribute(
      'aria-current',
      'true',
    )
  })

  it('ao fechar, o foco pode ir para outro lugar', async () => {
    const other = document.body.appendChild(document.createElement('button'))
    render(<Example finalFocus={() => other} />)
    await open()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(other).toHaveFocus())
    other.remove()
  })

  it('fecha ao clicar fora da imagem, e não ao clicar nela', async () => {
    render(<Example />)
    await open()
    const image = screen.getByAltText('Sala')
    await userEvent.click(image)
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    await userEvent.click(image.parentElement as HTMLElement)
    await closed()
  })

  it('avisa quando a imagem não carrega', async () => {
    render(<Example />)
    await open()
    fireEvent.error(screen.getByAltText('Sala'))
    expect(screen.getByText('Não foi possível abrir esta imagem.')).toBeInTheDocument()
  })

  it('repassa os atributos da imagem e usa a miniatura', async () => {
    const image = { ...images[0], thumbnail: '/p.jpg', referrerPolicy: 'no-referrer' as const }
    render(<Example images={[image, images[1]]} />)
    await open()
    expect(screen.getByAltText('Sala')).toHaveAttribute('referrerpolicy', 'no-referrer')
    const small = screen.getByRole('button', { name: 'Imagem 1 de 2' }).querySelector('img')
    expect(small).toHaveAttribute('src', '/p.jpg')
    expect(small).toHaveAttribute('referrerpolicy', 'no-referrer')
  })

  it('uma imagem só: sem miniaturas', async () => {
    render(<Example images={images.slice(0, 1)} />)
    await open()
    expect(screen.getAllByRole('button')).toHaveLength(1)
  })
})
