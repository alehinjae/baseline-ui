import { createContext, useContext, useMemo, type ReactNode } from 'react'

export type Locale = 'pt-BR' | 'en'

/** Os textos que os próprios componentes escrevem, quando a prop não é passada. */
export interface BuiltInTexts {
  appShell: { skip: string }
  carousel: {
    previous: string
    next: string
    /** a contagem começa em 1; `last` só difere de `first` na faixa */
    status: (first: number, last: number, count: number) => string
    item: (position: number, count: number) => string
  }
  chat: {
    /** o nome da conversa para o leitor de tela */
    label: (contactName: string) => string
    me: string
    typing: (contactName: string) => string
    input: string
    send: string
    time: (sentAt: Date, timeZone?: string) => string
    /** `day` é a meia-noite do dia em UTC: formate com `timeZone: 'UTC'` */
    day: (day: Date, daysAgo: number) => string
  }
  chip: { remove: string }
  drawer: { close: string }
  imageViewer: {
    close: string
    previous: string
    next: string
    loading: string
    error: string
    status: (position: number, count: number) => string
    thumbnail: (position: number, count: number) => string
  }
  numberField: { decrement: string; increment: string }
  pagination: {
    label: string
    previous: string
    next: string
    status: (page: number, pageCount: number) => string
  }
  spinner: { label: string }
}

export type BuiltInTextsOverride = { [K in keyof BuiltInTexts]?: Partial<BuiltInTexts[K]> }

const chatDates = (locale: Locale, today: string, yesterday: string) => ({
  time: (sentAt: Date, timeZone?: string) =>
    sentAt.toLocaleTimeString(locale, {
      hour: locale === 'en' ? 'numeric' : '2-digit',
      minute: '2-digit',
      timeZone,
    }),
  day: (day: Date, daysAgo: number) =>
    daysAgo === 0
      ? today
      : daysAgo === 1
        ? yesterday
        : day.toLocaleDateString(locale, { dateStyle: 'long', timeZone: 'UTC' }),
})

const builtIn: Record<Locale, BuiltInTexts> = {
  'pt-BR': {
    appShell: { skip: 'Pular para o conteúdo' },
    carousel: {
      previous: 'Anterior',
      next: 'Próximo',
      status: (first, last, count) =>
        first === last ? `${first} de ${count}` : `${first} a ${last} de ${count}`,
      item: (position, count) => `${position} de ${count}`,
    },
    chat: {
      label: (contactName) => `Conversa com ${contactName}`,
      me: 'Você',
      typing: (contactName) => `${contactName} está digitando`,
      input: 'Mensagem',
      send: 'Enviar',
      ...chatDates('pt-BR', 'Hoje', 'Ontem'),
    },
    chip: { remove: 'Remover' },
    drawer: { close: 'Fechar' },
    imageViewer: {
      close: 'Fechar',
      previous: 'Imagem anterior',
      next: 'Próxima imagem',
      loading: 'Carregando a imagem',
      error: 'Não foi possível abrir esta imagem.',
      status: (position, count) => `${position} de ${count}`,
      thumbnail: (position, count) => `Imagem ${position} de ${count}`,
    },
    numberField: { decrement: 'Diminuir', increment: 'Aumentar' },
    pagination: {
      label: 'Paginação',
      previous: 'Anterior',
      next: 'Próxima',
      status: (page, pageCount) => `Página ${page} de ${pageCount}`,
    },
    spinner: { label: 'Carregando' },
  },
  en: {
    appShell: { skip: 'Skip to content' },
    carousel: {
      previous: 'Previous',
      next: 'Next',
      status: (first, last, count) =>
        first === last ? `${first} of ${count}` : `${first}–${last} of ${count}`,
      item: (position, count) => `${position} of ${count}`,
    },
    chat: {
      label: (contactName) => `Conversation with ${contactName}`,
      me: 'You',
      typing: (contactName) => `${contactName} is typing`,
      input: 'Message',
      send: 'Send',
      ...chatDates('en', 'Today', 'Yesterday'),
    },
    chip: { remove: 'Remove' },
    drawer: { close: 'Close' },
    imageViewer: {
      close: 'Close',
      previous: 'Previous image',
      next: 'Next image',
      loading: 'Loading image',
      error: 'This image couldn’t be opened.',
      status: (position, count) => `${position} of ${count}`,
      thumbnail: (position, count) => `Image ${position} of ${count}`,
    },
    numberField: { decrement: 'Decrease', increment: 'Increase' },
    pagination: {
      label: 'Pagination',
      previous: 'Previous',
      next: 'Next',
      status: (page, pageCount) => `Page ${page} of ${pageCount}`,
    },
    spinner: { label: 'Loading' },
  },
}

const TextsContext = createContext<BuiltInTexts>(builtIn['pt-BR'])

export interface LocaleProviderProps {
  /** o idioma dos textos que os componentes escrevem sozinhos */
  locale: Locale
  /** troca só alguns textos: um produto em outro idioma passa todos */
  texts?: BuiltInTextsOverride
  children: ReactNode
}

/**
 * Muda o idioma dos textos prontos dos componentes: "Fechar", "Carregando",
 * "Página 2 de 5". A prop de cada componente continua valendo por cima.
 */
export function LocaleProvider({ locale, texts, children }: LocaleProviderProps) {
  const value = useMemo(() => {
    const base = builtIn[locale]
    if (!texts) return base
    const merged = { ...base } as Record<string, unknown>
    for (const [key, part] of Object.entries(texts)) {
      merged[key] = { ...base[key as keyof BuiltInTexts], ...part }
    }
    return merged as unknown as BuiltInTexts
  }, [locale, texts])
  return <TextsContext.Provider value={value}>{children}</TextsContext.Provider>
}

/** Os textos prontos do idioma em uso. Sem `LocaleProvider`, português. */
export function useBuiltInTexts() {
  return useContext(TextsContext)
}
