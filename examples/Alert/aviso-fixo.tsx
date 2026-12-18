import { Alert } from 'baseline-ui'

export default function AvisoFixo() {
  return (
    // já estava na página ao abrir: role="note" evita interromper o leitor de tela
    <Alert variant="info" role="note" title="Plano de teste">
      Você tem até 30 de junho para escolher um plano.
    </Alert>
  )
}
