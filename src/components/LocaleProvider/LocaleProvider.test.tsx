import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { expectNoA11yViolations } from '../../test/a11y'
import { AppShell } from '../AppShell/AppShell'
import { Carousel } from '../Carousel/Carousel'
import { Chip } from '../Chip/Chip'
import { Pagination } from '../Pagination/Pagination'
import { Spinner } from '../Spinner/Spinner'
import { LocaleProvider } from './LocaleProvider'

const noop = () => {}

function Tudo() {
  return (
    <>
      <Spinner />
      <Chip onRemove={noop}>Design</Chip>
      <Pagination page={2} pageCount={5} onPageChange={noop} />
      <Carousel aria-label="Photos">
        <p>A</p>
        <p>B</p>
      </Carousel>
    </>
  )
}

describe('LocaleProvider', () => {
  it('sem provedor, os textos prontos ficam em português', () => {
    render(<Tudo />)
    expect(screen.getByRole('status', { name: 'Carregando' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Paginação' })).toBeInTheDocument()
    expect(screen.getByText('Página 2 de 5')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Próximo' })).toBeInTheDocument()
  })

  it('com locale="en", todos saem em inglês', () => {
    render(
      <LocaleProvider locale="en">
        <Tudo />
      </LocaleProvider>,
    )
    expect(screen.getByRole('status', { name: 'Loading' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Remove/ })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Pagination' })).toBeInTheDocument()
    expect(screen.getByText('Page 2 of 5')).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: 'Next' })).toHaveLength(2)
    expect(screen.getByText('1 of 2')).toBeInTheDocument()
    expect(screen.getByRole('group', { name: '1 of 2' })).toBeInTheDocument()
  })

  it('a prop do componente vence o idioma', () => {
    render(
      <LocaleProvider locale="en">
        <Spinner label="Enviando vídeo" />
      </LocaleProvider>,
    )
    expect(screen.getByRole('status', { name: 'Enviando vídeo' })).toBeInTheDocument()
  })

  it('texts troca só o que foi passado', () => {
    render(
      <LocaleProvider locale="en" texts={{ appShell: { skip: 'Saltar al contenido' } }}>
        <AppShell>
          <Spinner />
        </AppShell>
      </LocaleProvider>,
    )
    expect(screen.getByText('Saltar al contenido')).toBeInTheDocument()
    expect(screen.getByRole('status', { name: 'Loading' })).toBeInTheDocument()
  })

  it('não tem violações de acessibilidade', async () => {
    const { container } = render(
      <LocaleProvider locale="en">
        <Tudo />
      </LocaleProvider>,
    )
    await expectNoA11yViolations(container)
  })
})
