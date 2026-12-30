'use client'

// Diretiva no topo do bundle inteiro: torna todo o pacote um "client boundary"
// único para o Next.js/RSC — quem consome não precisa se preocupar em marcar
// 'use client' de novo, mesmo dentro de Server Components.
//
// Estilos NÃO são importados aqui — vêm de 'baseline-ui/styles.css', um
// arquivo separado (ver src/styles.css) que o consumidor importa uma vez
// no layout raiz da aplicação.

export { Button } from './components/Button/Button'
export type { ButtonProps, ButtonVariant, ButtonSize } from './components/Button/Button'

export { ButtonLink } from './components/ButtonLink/ButtonLink'
export type { ButtonLinkProps } from './components/ButtonLink/ButtonLink'

export * as Dialog from './components/Dialog/Dialog'
export * as Field from './components/Field/Field'
export * as Select from './components/Select/Select'
export * as Combobox from './components/Combobox/Combobox'
export * as ToggleGroup from './components/ToggleGroup/ToggleGroup'
export * as NumberField from './components/NumberField/NumberField'
export * as Drawer from './components/Drawer/Drawer'
export * as Popover from './components/Popover/Popover'
export * as Switch from './components/Switch/Switch'
export * as Tabs from './components/Tabs/Tabs'
export * as Accordion from './components/Accordion/Accordion'
export * as Progress from './components/Progress/Progress'
export * as Table from './components/Table/Table'

export { Checkbox } from './components/Checkbox/Checkbox'
export type { CheckboxProps } from './components/Checkbox/Checkbox'

export { Card } from './components/Card/Card'
export type { CardProps, CardPadding } from './components/Card/Card'

export { Text } from './components/Text/Text'
export type { TextProps, TextVariant, TextElement } from './components/Text/Text'

export { Badge } from './components/Badge/Badge'
export type { BadgeProps, BadgeVariant } from './components/Badge/Badge'

export { Alert } from './components/Alert/Alert'
export type { AlertProps, AlertVariant } from './components/Alert/Alert'

export { Spinner } from './components/Spinner/Spinner'
export type { SpinnerProps, SpinnerSize } from './components/Spinner/Spinner'

export { Stack } from './components/Stack/Stack'
export type { StackProps, StackGap } from './components/Stack/Stack'

export { Grid } from './components/Grid/Grid'
export type { GridProps, GridCols } from './components/Grid/Grid'

export { Chip } from './components/Chip/Chip'
export type { ChipProps } from './components/Chip/Chip'

export { Skeleton } from './components/Skeleton/Skeleton'
export type { SkeletonProps, SkeletonVariant } from './components/Skeleton/Skeleton'

export { Pagination } from './components/Pagination/Pagination'
export type { PaginationProps } from './components/Pagination/Pagination'

export { Carousel } from './components/Carousel/Carousel'
export type { CarouselProps, CarouselLayout } from './components/Carousel/Carousel'

export { ImageViewer } from './components/ImageViewer/ImageViewer'
export type { ImageViewerProps, ViewerImage } from './components/ImageViewer/ImageViewer'

export { EmptyState } from './components/EmptyState/EmptyState'
export type { EmptyStateProps } from './components/EmptyState/EmptyState'

export { AppShell } from './components/AppShell/AppShell'
export type { AppShellProps } from './components/AppShell/AppShell'

export { PageHeader } from './components/PageHeader/PageHeader'
export type { PageHeaderProps } from './components/PageHeader/PageHeader'

export { Section } from './components/Section/Section'
export type { SectionProps } from './components/Section/Section'

export { PanelLayout } from './components/PanelLayout/PanelLayout'
export type { PanelLayoutProps } from './components/PanelLayout/PanelLayout'

export { LocaleProvider } from './components/LocaleProvider/LocaleProvider'
export type {
  LocaleProviderProps,
  Locale,
  BuiltInTexts,
  BuiltInTextsOverride,
} from './components/LocaleProvider/LocaleProvider'

export { ScrollArea } from './components/ScrollArea/ScrollArea'
export type { ScrollAreaProps } from './components/ScrollArea/ScrollArea'

export { InlineButton } from './components/InlineButton/InlineButton'
export type { InlineButtonProps } from './components/InlineButton/InlineButton'
export * as OptionList from './components/OptionList/OptionList'

export { Chat } from './components/Chat/Chat'
export type { ChatMessage, ChatProps } from './components/Chat/Chat'
