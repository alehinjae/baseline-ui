import { act, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { createPortal } from 'react-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { expectNoA11yViolations } from '../../test/a11y'
import * as Table from './Table'

const names = ['Ana', 'Caio', 'Lia']

function Example({
  onAction,
  onRemove,
  selected,
  ...root
}: {
  onAction?: (name: string) => void
  onRemove?: () => void
  selected?: string
  stacked?: boolean
  stickyHeader?: boolean
  density?: Table.TableDensity
}) {
  return (
    <Table.Root caption="Pessoas" {...root}>
      <Table.Header>
        <Table.Row>
          <Table.Head>Nome</Table.Head>
          <Table.Head align="end">Valor</Table.Head>
          <Table.Head labelHidden>Ações</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {names.map((name) => (
          <Table.Row
            key={name}
            selected={name === selected}
            onAction={onAction && (() => onAction(name))}
          >
            <Table.RowHeader>
              <Table.RowButton>{name}</Table.RowButton>
            </Table.RowHeader>
            <Table.Cell align="end" label="Valor">
              10 {name}
            </Table.Cell>
            <Table.Cell>
              <button onClick={onRemove}>Remover {name}</button>
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  )
}

afterEach(() => {
  window.getSelection()?.removeAllRanges()
  vi.unstubAllGlobals()
})

describe('Table: estrutura', () => {
  it('é uma tabela nativa, com nome, papéis e escopo dos cabeçalhos', async () => {
    const { container } = render(<Example stacked stickyHeader density="compact" selected="Caio" />)
    const table = screen.getByRole('table', { name: 'Pessoas' })
    expect(table.tagName).toBe('TABLE')
    expect(screen.getByRole('columnheader', { name: 'Nome' })).toHaveAttribute('scope', 'col')
    expect(screen.getByRole('rowheader', { name: 'Ana' })).toHaveAttribute('scope', 'row')
    // sem o papel escrito, o display dos cartões tiraria a tabela do leitor de tela
    for (const el of table.querySelectorAll('thead, tbody, tr, th, td')) {
      expect(el).toHaveAttribute('role')
    }
    const box = container.firstElementChild
    expect(box).toHaveAttribute('data-bl-stacked')
    expect(box).toHaveAttribute('data-bl-sticky-header')
    expect(box).toHaveAttribute('data-bl-density', 'compact')
    await expectNoA11yViolations(container)
  })

  it('o nome também pode vir de aria-label; className e style vão para a caixa de fora', () => {
    const { container } = render(
      <Table.Root aria-label="Notas" id="notas" className="minha" style={{ maxHeight: 200 }}>
        <Table.Body />
      </Table.Root>,
    )
    const box = container.firstElementChild as HTMLElement
    expect(box).toHaveClass('bl-table', 'minha')
    expect(box.style.maxHeight).toBe('200px')
    expect(screen.getByRole('table', { name: 'Notas' })).toHaveAttribute('id', 'notas')
  })

  it('alinha números ao fim; o nome da coluna do cartão não se repete no leitor de tela', () => {
    render(<Example />)
    const cell = screen.getByRole('cell', { name: '10 Ana' })
    expect(cell).toHaveAttribute('data-bl-align', 'end')
    expect(within(cell).getByText('Valor')).toHaveAttribute('aria-hidden', 'true')
  })

  it('grupos: cada Body tem um título que vale para as linhas dele', async () => {
    const { container } = render(
      <Table.Root caption="Aulas">
        {['Manhã', 'Noite'].map((group) => (
          <Table.Body key={group}>
            <Table.GroupHeader columns={2}>{group}</Table.GroupHeader>
            <Table.Row>
              <Table.RowHeader>Desenho</Table.RowHeader>
              <Table.Cell>8</Table.Cell>
            </Table.Row>
          </Table.Body>
        ))}
      </Table.Root>,
    )
    const header = screen.getByText('Manhã')
    expect(header).toHaveAttribute('scope', 'rowgroup')
    expect(header).toHaveAttribute('colspan', '2')
    await expectNoA11yViolations(container)
  })
})

describe('Table: linha que faz algo', () => {
  it('a ação acontece uma vez, por qualquer parte da linha e pelo teclado', async () => {
    const onAction = vi.fn()
    render(<Example onAction={onAction} />)
    await userEvent.click(screen.getByRole('cell', { name: '10 Ana' }))
    expect(onAction.mock.calls).toEqual([['Ana']])
    await userEvent.click(screen.getByRole('button', { name: 'Caio' }))
    expect(onAction.mock.calls).toEqual([['Ana'], ['Caio']])
    await userEvent.keyboard('{Enter}')
    await userEvent.keyboard(' ')
    expect(onAction).toHaveBeenCalledTimes(4)
  })

  it('um controle dentro da linha faz só o que é dele', async () => {
    const onAction = vi.fn()
    const onRemove = vi.fn()
    render(<Example onAction={onAction} onRemove={onRemove} />)
    await userEvent.click(screen.getByRole('button', { name: 'Remover Ana' }))
    expect(onRemove).toHaveBeenCalledTimes(1)
    expect(onAction).not.toHaveBeenCalled()
  })

  it('selecionar um texto da linha não aciona; o botão aciona mesmo assim', () => {
    const onAction = vi.fn()
    render(<Example onAction={onAction} />)
    const cell = screen.getByRole('cell', { name: '10 Ana' })
    window.getSelection()?.selectAllChildren(cell)
    fireEvent.click(cell)
    expect(onAction).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: 'Ana' }))
    expect(onAction).toHaveBeenCalledTimes(1)
  })

  it('clique num diálogo aberto pela linha, fora dela na página, não aciona', () => {
    const onAction = vi.fn()
    render(
      <Table.Root caption="Pessoas">
        <Table.Body>
          <Table.Row onAction={onAction}>
            <Table.Cell>{createPortal(<p>No diálogo</p>, document.body)}</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>,
    )
    fireEvent.click(screen.getByText('No diálogo'))
    expect(onAction).not.toHaveBeenCalled()
  })

  it('preventDefault no clique do botão cancela a ação', async () => {
    const onAction = vi.fn()
    render(
      <Table.Root caption="Pessoas">
        <Table.Body>
          <Table.Row onAction={onAction}>
            <Table.RowHeader>
              <Table.RowButton onClick={(event) => event.preventDefault()}>Ana</Table.RowButton>
            </Table.RowHeader>
          </Table.Row>
        </Table.Body>
      </Table.Root>,
    )
    await userEvent.click(screen.getByRole('button'))
    expect(onAction).not.toHaveBeenCalled()
  })

  it('as setas vão de um botão de linha a outro e param nas pontas', async () => {
    render(<Example onAction={() => {}} />)
    const button = (name: string) => screen.getByRole('button', { name })
    await userEvent.tab()
    expect(button('Ana')).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}{ArrowDown}')
    expect(button('Lia')).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    expect(button('Lia')).toHaveFocus()
    await userEvent.keyboard('{ArrowUp}')
    expect(button('Caio')).toHaveFocus()
  })

  it('o botão aceita ref e props nativas, e nunca envia o formulário', () => {
    const ref = createRef<HTMLButtonElement>()
    render(
      <Table.Root caption="Pessoas">
        <Table.Body>
          <Table.Row>
            <Table.RowHeader>
              <Table.RowButton ref={ref} aria-expanded={false} className="meu">
                Ana
              </Table.RowButton>
            </Table.RowHeader>
          </Table.Row>
        </Table.Body>
      </Table.Root>,
    )
    expect(ref.current).toBe(screen.getByRole('button', { name: 'Ana', expanded: false }))
    expect(ref.current).toHaveClass('bl-table-row-button', 'meu')
    expect(ref.current).toHaveAttribute('type', 'button')
  })

  it('a selecionada é dita pelo botão, sem aria-selected, que só existe em grade', () => {
    const { container } = render(<Example onAction={() => {}} selected="Caio" />)
    expect(screen.getByRole('button', { name: 'Caio' })).toHaveAttribute('aria-current', 'true')
    expect(screen.getByRole('button', { name: 'Ana' })).not.toHaveAttribute('aria-current')
    expect(container.querySelectorAll('[data-bl-selected]')).toHaveLength(1)
    expect(container.querySelector('[aria-selected], tr[tabindex], tr[role="button"]')).toBeNull()
  })
})

describe('Table: carregando e vazia', () => {
  it('Loading desenha linhas e colunas fixas, e avisa uma vez só', async () => {
    const { container } = render(
      <Table.Root caption="Pessoas">
        <Table.Loading columns={3} rows={4} />
      </Table.Root>,
    )
    const body = container.querySelector('tbody')
    expect(body).toHaveAttribute('aria-busy', 'true')
    expect(container.querySelectorAll('tr')).toHaveLength(4)
    expect(container.querySelectorAll('.bl-skeleton')).toHaveLength(12)
    expect(screen.getAllByText('Carregando')).toHaveLength(1)
    expect(screen.getAllByRole('row')).toHaveLength(1)
    await expectNoA11yViolations(container)
  })

  it('Empty ocupa todas as colunas', async () => {
    const { container } = render(
      <Table.Root caption="Pessoas">
        <Table.Empty columns={3}>Ninguém ainda</Table.Empty>
      </Table.Root>,
    )
    expect(screen.getByRole('cell', { name: 'Ninguém ainda' })).toHaveAttribute('colspan', '3')
    await expectNoA11yViolations(container)
  })
})

describe('Table: quando não cabe', () => {
  it('a caixa que rola recebe foco, papel e nome; a que cabe, não', async () => {
    let measure = () => {}
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(callback: () => void) {
          measure = callback
        }
        observe() {}
        disconnect() {}
      },
    )
    const { container } = render(<Example />)
    const box = container.firstElementChild as HTMLElement
    const table = screen.getByRole('table')
    act(() => measure())
    expect(box).toHaveAttribute('data-bl-overflow', 'none')
    expect(box).not.toHaveAttribute('tabindex')

    vi.spyOn(table, 'offsetWidth', 'get').mockReturnValue(900)
    act(() => measure())
    expect(box).toHaveAttribute('data-bl-overflow', 'scroll')
    expect(screen.getByRole('region', { name: 'Pessoas' })).toBe(box)
    expect(box).toHaveAttribute('tabindex', '0')
    await expectNoA11yViolations(container)
  })
})
