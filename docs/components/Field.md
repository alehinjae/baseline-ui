<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# Field

Campo de texto com rótulo, ajuda e erro ligados entre si.

## Quando usar

- A pessoa digita texto, e-mail, número, senha ou data.
- Um Switch precisa de rótulo e de texto de ajuda.

## Quando não usar

| Situação                                   | Em vez disso                                                         |
| ------------------------------------------ | -------------------------------------------------------------------- |
| A resposta é só sim ou não e vale na hora. | Use [Switch](./Switch.md), com o Field em volta para dar o rótulo.   |
| A escolha vem de uma lista fechada.        | O baseline-ui ainda não tem Select. Veja `notAvailable` no manifest. |

## Obrigatório

- Todo campo tem `Field.Label`. O `placeholder` é só exemplo e some quando a pessoa digita.
- Não conte com `Field.Error` no modo padrão (`onSubmit`) dentro de um `<form>` comum: ele não aparece. Use `validationMode="onBlur"` ou controle com `invalid` e `match`.
- Com `onBlur`, campo obrigatório vazio só mostra erro depois que a pessoa digita e apaga. Para cobrar campos nunca tocados, valide no envio.

## Recomendado

- Use `noValidate` no `<form>` quando controlar o erro, para o balão do navegador não aparecer.
- Diga no erro como corrigir: “Informe um e-mail válido”, e não “Campo inválido”.
- Para texto longo, use `<Field.Control render={<textarea />} />`.

## Teclado

| Tecla | O que faz                              |
| ----- | -------------------------------------- |
| Tab   | Entra no campo e segue para o próximo. |

## Exemplos

### Formulário com erro no envio

```tsx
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
```

Arquivo: [`examples/Field/formulario.tsx`](../../examples/Field/formulario.tsx)

### Validar ao sair do campo

```tsx
import { Field } from 'baseline-ui'

export default function ValidarAoSair() {
  return (
    <Field.Root name="site" validationMode="onBlur">
      <Field.Label>Site</Field.Label>
      <Field.Control type="url" placeholder="https://exemplo.com" />
      <Field.Error match="typeMismatch">Comece o endereço com https://</Field.Error>
    </Field.Root>
  )
}
```

Arquivo: [`examples/Field/validar-ao-sair.tsx`](../../examples/Field/validar-ao-sair.tsx)

### Texto longo

```tsx
import { Field } from 'baseline-ui'

export default function TextoLongo() {
  return (
    <Field.Root name="observacoes">
      <Field.Label>Observações (opcional)</Field.Label>
      <Field.Control render={<textarea rows={4} />} />
    </Field.Root>
  )
}
```

Arquivo: [`examples/Field/texto-longo.tsx`](../../examples/Field/texto-longo.tsx)

## Contrato técnico

**Tipo:** `compound` — comportamento herdado de `@base-ui/react/field` (ver [ADR 0001](../decisions/0001-por-que-base-ui.md): Base UI cuida de teclado, foco e ARIA; o baseline-ui só adiciona tokens + CSS).

### Partes

| Parte         | Estilizada pelo baseline-ui       | Classe CSS             |
| ------------- | --------------------------------- | ---------------------- |
| `Root`        | sim                               | `bl-field`             |
| `Label`       | sim                               | `bl-field-label`       |
| `Control`     | sim                               | `bl-field-control`     |
| `Description` | sim                               | `bl-field-description` |
| `Error`       | sim                               | `bl-field-error`       |
| `Validity`    | não (reexportado puro do Base UI) | —                      |

### Estados

- `focus-visible`
- `invalid`
- `disabled`

### Tokens consumidos

| Token                 | Origem                                              |
| --------------------- | --------------------------------------------------- |
| `color.bg`            | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.bg-subtle`     | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.text`          | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.text-muted`    | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.border-strong` | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.accent`        | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.danger`        | `tokens/semantic.light.json (e semantic.dark.json)` |
| `space.2`             | `tokens/primitives.json`                            |
| `space.3`             | `tokens/primitives.json`                            |
| `radius.md`           | `tokens/primitives.json`                            |
| `font.sans`           | `tokens/primitives.json`                            |
| `font-size.sm`        | `tokens/primitives.json`                            |
| `font-size.md`        | `tokens/primitives.json`                            |
| `font-size.lg`        | `tokens/primitives.json`                            |
| `font-weight.medium`  | `tokens/primitives.json`                            |
| `focus-ring.width`    | `tokens/primitives.json`                            |
| `focus-ring.offset`   | `tokens/primitives.json`                            |
| `size.control-md`     | `tokens/primitives.json`                            |
| `duration.fast`       | `tokens/primitives.json`                            |
| `easing.standard`     | `tokens/primitives.json`                            |
