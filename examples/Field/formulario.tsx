import { useState, type FormEvent } from 'react'
import { Button, Field, Stack } from 'baseline-ui'

export default function FormularioDeContato() {
  const [erro, setErro] = useState('')

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    const email = String(new FormData(evento.currentTarget).get('email') ?? '')
    setErro(email.includes('@') ? '' : 'Informe um e-mail válido, como voce@exemplo.com.')
  }

  return (
    // noValidate: quem mostra o erro é o Field, não o balão do navegador
    <form onSubmit={enviar} noValidate>
      <Stack gap={4}>
        <Field.Root name="email" invalid={erro !== ''}>
          <Field.Label>E-mail</Field.Label>
          <Field.Control type="email" autoComplete="email" />
          <Field.Description>Usado só para responder a sua mensagem.</Field.Description>
          <Field.Error match={erro !== ''}>{erro}</Field.Error>
        </Field.Root>
        <Stack direction="row">
          <Button type="submit">Enviar</Button>
        </Stack>
      </Stack>
    </form>
  )
}
