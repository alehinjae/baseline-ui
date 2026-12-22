/* Elementos nativos de tabela, com o papel (`role`) escrito em cada um. Parece
   repetido, mas em cartões o CSS troca o `display`, e com isso o navegador
   deixaria de tratar os elementos como tabela para o leitor de tela. */
/* eslint-disable jsx-a11y/no-redundant-roles, jsx-a11y/no-interactive-element-to-noninteractive-role */
import * as React from 'react'
import {
  createContext,
  forwardRef,
  useContext,
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type HTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  type TableHTMLAttributes,
  type TdHTMLAttributes,
  type ThHTMLAttributes,
} from 'react'
import { useBuiltInTexts } from '../LocaleProvider/LocaleProvider'
import { Skeleton } from '../Skeleton/Skeleton'

export type TableAlign = 'start' | 'end'
export type TableDensity = 'default' | 'compact'

// O React 17 não tem useId. O nome passa por toString para o empacotador não
// reclamar de algo que falta naquela versão.
let count = 0
const useStableId: () => string =
  (React as unknown as Record<string, (() => string) | undefined>)['useId'.toString()] ??
  function useCounterId() {
    return useState(() => `bl-table-${(count += 1)}`)[0]
  }

/** Toda tabela tem nome: um título próprio, ou o de um texto que já está na página. */
type TableName =
  | { caption: ReactNode; 'aria-label'?: undefined; 'aria-labelledby'?: undefined }
  | { caption?: undefined; 'aria-label': string; 'aria-labelledby'?: undefined }
  | { caption?: undefined; 'aria-label'?: undefined; 'aria-labelledby': string }

export type TableRootProps = Omit<
  TableHTMLAttributes<HTMLTableElement>,
  'className' | 'style' | 'aria-label' | 'aria-labelledby'
> &
  TableName & {
    /** o título continua valendo para o leitor de tela, sem aparecer */
    captionHidden?: boolean
    /** o cabeçalho fica à vista enquanto a pessoa desce a página */
    stickyHeader?: boolean
    /** com menos de 640px para a tabela, cada linha vira um cartão */
    stacked?: boolean
    density?: TableDensity
    /** a caixa de fora: largura, margem e, se quiser que ela role, `max-height` */
    className?: string
    style?: CSSProperties
  }

export type TableHeaderProps = HTMLAttributes<HTMLTableSectionElement>
export type TableBodyProps = HTMLAttributes<HTMLTableSectionElement>

export interface TableRowProps extends HTMLAttributes<HTMLTableRowElement> {
  /** o que a linha faz; exige um RowButton dentro do RowHeader */
  onAction?: (event: MouseEvent<HTMLTableRowElement>) => void
  selected?: boolean
}

export interface TableRowHeaderProps extends Omit<
  ThHTMLAttributes<HTMLTableCellElement>,
  'align' | 'scope'
> {
  align?: TableAlign
}

export interface TableHeadProps extends TableRowHeaderProps {
  /** o nome da coluna continua para o leitor de tela, sem aparecer, como em “Ações” */
  labelHidden?: boolean
}

export type TableRowButtonProps = ButtonHTMLAttributes<HTMLButtonElement>

export interface TableCellProps extends Omit<TdHTMLAttributes<HTMLTableCellElement>, 'align'> {
  align?: TableAlign
  /** o nome da coluna, mostrado ao lado do valor quando a linha vira cartão */
  label?: ReactNode
}

export interface TableGroupHeaderProps extends Omit<
  ThHTMLAttributes<HTMLTableCellElement>,
  'align' | 'scope' | 'colSpan'
> {
  /** quantas colunas a tabela tem */
  columns: number
}

export interface TableEmptyProps extends HTMLAttributes<HTMLTableSectionElement> {
  /** quantas colunas a tabela tem */
  columns: number
}

export interface TableLoadingProps extends Omit<
  HTMLAttributes<HTMLTableSectionElement>,
  'children'
> {
  /** quantas colunas a tabela tem */
  columns: number
  rows?: number
  /** dito pelo leitor de tela no lugar das linhas */
  label?: string
}

/**
 * Se a tabela cabe, a caixa não rola: só assim o cabeçalho preso acompanha a
 * página. Se não cabe, a caixa rola por dentro e recebe o foco do teclado.
 */
function useOverflow() {
  const box = useRef<HTMLDivElement>(null)
  const table = useRef<HTMLTableElement>(null)
  const [overflow, setOverflow] = useState<'none' | 'scroll'>()
  useEffect(() => {
    const outer = box.current
    const inner = table.current
    if (!outer || !inner || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(() => {
      const fits =
        inner.offsetWidth <= outer.clientWidth + 1 && inner.offsetHeight <= outer.clientHeight + 1
      setOverflow(fits ? 'none' : 'scroll')
    })
    observer.observe(outer)
    observer.observe(inner)
    return () => observer.disconnect()
  }, [])
  return { box, table, overflow }
}

export function Root({
  caption,
  captionHidden = false,
  stickyHeader = false,
  stacked = false,
  density = 'default',
  'aria-label': label,
  'aria-labelledby': labelledBy,
  className = '',
  style,
  children,
  ...props
}: TableRootProps) {
  const { box, table, overflow } = useOverflow()
  const captionId = useStableId()
  const name = {
    'aria-label': label,
    'aria-labelledby': caption != null ? captionId : labelledBy,
  }
  return (
    <div
      ref={box}
      data-bl-density={density}
      data-bl-overflow={overflow}
      data-bl-sticky-header={stickyHeader ? '' : undefined}
      data-bl-stacked={stacked ? '' : undefined}
      className={`bl-table ${className}`.trim()}
      style={style}
      {...(overflow === 'scroll' ? { role: 'region', tabIndex: 0, ...name } : {})}
    >
      <table ref={table} role="table" className="bl-table-element" {...name} {...props}>
        {caption != null && (
          <caption
            id={captionId}
            className="bl-table-caption"
            data-bl-hidden={captionHidden ? '' : undefined}
          >
            {caption}
          </caption>
        )}
        {children}
      </table>
    </div>
  )
}

export function Header({ className = '', ...props }: TableHeaderProps) {
  return <thead role="rowgroup" className={`bl-table-header ${className}`.trim()} {...props} />
}

export function Body({ className = '', ...props }: TableBodyProps) {
  return <tbody role="rowgroup" className={`bl-table-body ${className}`.trim()} {...props} />
}

const SelectedContext = createContext(false)

/** O que tem a própria ação dentro da linha. `[tabindex]` pega os controles feitos à mão. */
const CONTROLS =
  'a, button, input, select, textarea, label, summary, audio, video, [contenteditable], [tabindex]'

/** O clique vale para a linha toda? */
function isRowClick({ currentTarget: row, target }: MouseEvent<HTMLTableRowElement>) {
  // um diálogo ou menu aberto por um botão da linha: o React entrega o clique
  // aqui, mas na página ele acontece em outro lugar
  if (!(target instanceof Element) || !row.contains(target)) return false
  const control = target.closest(CONTROLS)
  if (control && control !== row && row.contains(control))
    return control.classList.contains('bl-table-row-button')
  // quem acabou de selecionar um texto quer copiar, e não abrir
  const selection = window.getSelection()
  return !(selection && !selection.isCollapsed && selection.getRangeAt(0).intersectsNode(row))
}

export function Row({
  onAction,
  selected = false,
  onClick,
  className = '',
  ...props
}: TableRowProps) {
  return (
    <SelectedContext.Provider value={selected}>
      {/* O clique na linha é um atalho do mouse e do dedo. O teclado e o leitor de
          tela usam o RowButton, cujo clique sobe até aqui: um caminho só, e a ação
          nunca acontece duas vezes (ADR 0030). */}
      <tr
        role="row"
        data-bl-interactive={onAction ? '' : undefined}
        data-bl-selected={selected ? '' : undefined}
        className={`bl-table-row ${className}`.trim()}
        onClick={(event) => {
          onClick?.(event)
          if (onAction && !event.defaultPrevented && isRowClick(event)) onAction(event)
        }}
        {...props}
      />
    </SelectedContext.Provider>
  )
}

export function Head({
  align = 'start',
  labelHidden = false,
  className = '',
  children,
  ...props
}: TableHeadProps) {
  return (
    <th
      role="columnheader"
      scope="col"
      data-bl-align={align}
      className={`bl-table-head ${className}`.trim()}
      {...props}
    >
      {labelHidden ? <span className="bl-table-hidden">{children}</span> : children}
    </th>
  )
}

export function RowHeader({ align = 'start', className = '', ...props }: TableRowHeaderProps) {
  return (
    <th
      role="rowheader"
      scope="row"
      data-bl-align={align}
      className={`bl-table-row-header ${className}`.trim()}
      {...props}
    />
  )
}

/** As setas levam ao botão da linha vizinha; nas pontas, a página rola como sempre. */
function moveFocus(event: KeyboardEvent<HTMLButtonElement>) {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
  const step = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0
  const table = event.currentTarget.closest('table')
  if (!step || !table) return
  const buttons = [
    ...table.querySelectorAll<HTMLButtonElement>('.bl-table-row-button:not(:disabled)'),
  ]
  const next = buttons[buttons.indexOf(event.currentTarget) + step]
  if (!next) return
  event.preventDefault()
  next.focus()
}

export const RowButton = forwardRef<HTMLButtonElement, TableRowButtonProps>(function RowButton(
  { onKeyDown, className = '', ...props },
  ref,
) {
  const selected = useContext(SelectedContext)
  return (
    <button
      ref={ref}
      type="button"
      // aria-selected só existe em grade: numa tabela, quem diz é o botão
      aria-current={selected || undefined}
      className={`bl-table-row-button ${className}`.trim()}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (!event.defaultPrevented) moveFocus(event)
      }}
      {...props}
    />
  )
})

export function Cell({
  align = 'start',
  label,
  className = '',
  children,
  ...props
}: TableCellProps) {
  return (
    <td
      role="cell"
      data-bl-align={align}
      data-bl-labelled={label != null ? '' : undefined}
      className={`bl-table-cell ${className}`.trim()}
      {...props}
    >
      {label != null ? (
        <>
          {/* o leitor de tela já diz a coluna, pelo cabeçalho */}
          <span aria-hidden="true" className="bl-table-cell-label">
            {label}
          </span>
          <div className="bl-table-cell-content">{children}</div>
        </>
      ) : (
        children
      )}
    </td>
  )
}

export function GroupHeader({ columns, className = '', ...props }: TableGroupHeaderProps) {
  return (
    <tr role="row">
      <th
        role="rowheader"
        scope="rowgroup"
        colSpan={columns}
        className={`bl-table-group-header ${className}`.trim()}
        {...props}
      />
    </tr>
  )
}

export function Empty({ columns, className = '', children, ...props }: TableEmptyProps) {
  return (
    <tbody role="rowgroup" className={`bl-table-empty ${className}`.trim()} {...props}>
      <tr role="row">
        <td role="cell" colSpan={columns} className="bl-table-empty-cell">
          {children}
        </td>
      </tr>
    </tbody>
  )
}

export function Loading({ columns, rows = 5, label, className = '', ...props }: TableLoadingProps) {
  const texts = useBuiltInTexts().spinner
  return (
    <tbody
      role="rowgroup"
      aria-busy="true"
      className={`bl-table-loading ${className}`.trim()}
      {...props}
    >
      {Array.from({ length: rows }, (_, row) => (
        // o leitor de tela lê uma linha só, com o aviso; as outras são desenho
        <tr key={row} role="row" aria-hidden={row > 0 || undefined} className="bl-table-row">
          {Array.from({ length: columns }, (_, column) => (
            <td key={column} role="cell" className="bl-table-cell">
              {row === 0 && column === 0 && (
                <span className="bl-table-hidden">{label ?? texts.label}</span>
              )}
              <Skeleton />
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  )
}
