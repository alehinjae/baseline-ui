import type { ComponentProps } from 'react'

export type OptionListRootProps = ComponentProps<'ul'>
export interface OptionListItemProps extends ComponentProps<'button'> {
  /** a opção que está valendo agora */
  selected?: boolean
}

export function Root({ className = '', ...props }: OptionListRootProps) {
  // sem marcador, o Safari deixa de anunciar a lista: o papel vai escrito
  // eslint-disable-next-line jsx-a11y/no-redundant-roles
  return <ul role="list" className={`bl-option-list ${className}`.trim()} {...props} />
}

export function Item({ selected = false, className = '', ...props }: OptionListItemProps) {
  return (
    <li className="bl-option-list-row">
      <button
        type="button"
        aria-current={selected || undefined}
        className={`bl-option-list-item ${className}`.trim()}
        {...props}
      />
    </li>
  )
}
