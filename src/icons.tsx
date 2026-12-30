// Sinais que os próprios componentes desenham (seta, visto, fechar). Não são
// exportados: os ícones de um produto são dele.
const PATHS = {
  arrowUp: 'M12 19V5M6 11l6-6 6 6',
  check: 'm5 12 5 5 9-10',
  chevronDown: 'm6 9 6 6 6-6',
  chevronLeft: 'm15 6-6 6 6 6',
  chevronRight: 'm9 6 6 6-6 6',
  close: 'M6 6l12 12M18 6 6 18',
  minus: 'M6 12h12',
  plus: 'M12 6v12M6 12h12',
}

export function Icon({ name }: { name: keyof typeof PATHS }) {
  return (
    <svg
      className="bl-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={PATHS[name]} />
    </svg>
  )
}
