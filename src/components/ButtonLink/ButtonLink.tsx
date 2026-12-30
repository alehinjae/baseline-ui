import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import { withPress } from '../../press'
import type { ButtonSize, ButtonVariant } from '../Button/Button'

export interface ButtonLinkProps extends Omit<useRender.ComponentProps<'a'>, 'className'> {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
}

// Navegação com cara de botão. É separado do Button porque o motor do Button
// põe type/role de botão no que renderiza, e um link precisa continuar sendo
// link (ADR 0014). O visual vem de Button.css; `render` troca o <a> pelo link
// do roteador do produto.
export function ButtonLink({
  variant = 'solid',
  size = 'md',
  className = '',
  render,
  ...props
}: ButtonLinkProps) {
  return useRender({
    defaultTagName: 'a',
    render,
    props: mergeProps<'a'>(
      {
        'data-bl-variant': variant,
        'data-bl-size': size,
        className: `bl-button bl-button-link ${className}`.trim(),
      } as useRender.ElementProps<'a'>,
      withPress(props),
    ),
  })
}
