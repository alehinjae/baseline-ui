import { useState } from 'react'
import { Button, Spinner } from 'baseline-ui'

export default function Enviando() {
  const [enviando, setEnviando] = useState(false)

  return (
    // focusableWhenDisabled mantém o foco no botão enquanto ele está ocupado
    <Button disabled={enviando} focusableWhenDisabled onClick={() => setEnviando(true)}>
      {/* o texto já diz o que acontece: o Spinner fica só visual */}
      {enviando && <Spinner size="sm" aria-hidden="true" />}
      {enviando ? 'Enviando…' : 'Enviar'}
    </Button>
  )
}
