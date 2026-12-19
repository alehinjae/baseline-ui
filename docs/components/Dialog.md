<!-- ARQUIVO GERADO — não edite à mão.
     Fonte: baseline.manifest.json (scripts/generate-docs.mjs, npm run docs)
     Consistência com src/ garantida por scripts/check-manifest.mjs no build. -->

# Dialog

Interrompe a tela para uma decisão ou tarefa curta, com o foco preso dentro dele.

## Quando usar

- Confirmar algo difícil de desfazer.
- Concluir uma tarefa curta sem sair da página, como renomear.

## Quando não usar

| Situação                                                      | Em vez disso                     |
| ------------------------------------------------------------- | -------------------------------- |
| É só um aviso, sem decisão.                                   | Use [Alert](./Alert.md).         |
| A tarefa tem várias etapas ou pede consultar o resto da tela. | Use uma página própria.          |
| A informação é opcional e ligada a um trecho da tela.         | Use [Accordion](./Accordion.md). |

## Obrigatório

- Inclua sempre `Dialog.Title`: é ele que dá nome ao diálogo para leitores de tela.
- Inclua um `Dialog.Close` dentro do `Dialog.Popup`: leitores de tela por toque dependem dele para sair.
- Mantenha `Backdrop` e `Popup` dentro de `Dialog.Portal`.

## Recomendado

- Em confirmação destrutiva, use `disablePointerDismissal` e repita a ação no botão: “Excluir projeto”, e não “Sim”.
- Para estilizar `Trigger` e `Close`, passe `render={<Button />}`: sozinhos eles não têm estilo.
- Com formulário, controle `open` e feche só depois que o envio der certo.
- Prefira conteúdo curto. Se passar da altura da tela, o `Popup` rola por dentro e o foco começa nele, para a leitura partir do título.

## Teclado

| Tecla           | O que faz                                                                                                                       |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Enter ou Espaço | No gatilho, abre o diálogo e leva o foco para dentro: ao primeiro controle ou, se o conteúdo precisa rolar, ao próprio diálogo. |
| Tab e Shift+Tab | Percorre os controles sem sair do diálogo.                                                                                      |
| Esc             | Fecha e devolve o foco ao gatilho.                                                                                              |

## Exemplos

### Confirmar uma exclusão

```tsx
import { useState } from 'react'
import { Button, Dialog } from 'baseline-ui'

export default function ConfirmarExclusao() {
  const [aberto, setAberto] = useState(false)

  return (
    // disablePointerDismissal: clicar fora não descarta uma decisão importante
    <Dialog.Root open={aberto} onOpenChange={setAberto} disablePointerDismissal>
      <Dialog.Trigger render={<Button variant="danger" />}>Excluir projeto</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup>
          <Dialog.Title>Excluir o projeto?</Dialog.Title>
          <Dialog.Description>Os arquivos serão apagados e não voltam mais.</Dialog.Description>
          <Dialog.Actions>
            <Dialog.Close render={<Button variant="ghost" />}>Cancelar</Dialog.Close>
            <Button variant="danger" onClick={() => setAberto(false)}>
              Excluir projeto
            </Button>
          </Dialog.Actions>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
```

Arquivo: [`examples/Dialog/confirmar-exclusao.tsx`](../../examples/Dialog/confirmar-exclusao.tsx)

### Formulário curto

```tsx
import { useState, type FormEvent } from 'react'
import { Button, Dialog, Field, Stack } from 'baseline-ui'

export default function RenomearProjeto() {
  const [aberto, setAberto] = useState(false)

  function salvar(evento: FormEvent) {
    evento.preventDefault()
    // só fecha depois que o envio deu certo
    setAberto(false)
  }

  return (
    <Dialog.Root open={aberto} onOpenChange={setAberto}>
      <Dialog.Trigger render={<Button variant="outline" />}>Renomear</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup>
          <Dialog.Title>Renomear projeto</Dialog.Title>
          <form onSubmit={salvar}>
            <Stack gap={4}>
              <Field.Root name="nome">
                <Field.Label>Nome</Field.Label>
                <Field.Control required defaultValue="Campanha de verão" />
              </Field.Root>
              <Dialog.Actions>
                <Dialog.Close render={<Button variant="ghost" />}>Cancelar</Dialog.Close>
                <Button type="submit">Salvar</Button>
              </Dialog.Actions>
            </Stack>
          </form>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
```

Arquivo: [`examples/Dialog/formulario.tsx`](../../examples/Dialog/formulario.tsx)

### Texto que pode passar da altura da tela

```tsx
import { Button, Dialog, Stack, Text } from 'baseline-ui'

const regras = [
  'Use fotos e textos que sejam seus ou que tenham autorização.',
  'Não publique dados pessoais de outras pessoas.',
  'Identifique conteúdo pago como publicidade.',
  'Responda às denúncias em até cinco dias.',
  'Guarde os arquivos originais por um ano.',
  'Avise a equipe antes de apagar um projeto compartilhado.',
]

export default function TextoLongo() {
  return (
    <Dialog.Root>
      <Dialog.Trigger render={<Button variant="outline" />}>Ler as regras</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        {/* se não couber na tela, o Popup rola e a leitura começa no título */}
        <Dialog.Popup>
          <Dialog.Title>Regras de publicação</Dialog.Title>
          <Stack gap={4}>
            {regras.map((regra) => (
              <Text key={regra}>{regra}</Text>
            ))}
            <Dialog.Actions>
              <Dialog.Close render={<Button />}>Fechar</Dialog.Close>
            </Dialog.Actions>
          </Stack>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
```

Arquivo: [`examples/Dialog/texto-longo.tsx`](../../examples/Dialog/texto-longo.tsx)

## Contrato técnico

**Tipo:** `compound` — comportamento herdado de `@base-ui/react/dialog` (ver [ADR 0001](../decisions/0001-por-que-base-ui.md): Base UI cuida de teclado, foco e ARIA; o baseline-ui só adiciona tokens + CSS).

### Partes

| Parte         | Estilizada pelo baseline-ui       | Classe CSS                                                                |
| ------------- | --------------------------------- | ------------------------------------------------------------------------- |
| `Root`        | não (reexportado puro do Base UI) | —                                                                         |
| `Trigger`     | não (reexportado puro do Base UI) | —                                                                         |
| `Portal`      | não (reexportado puro do Base UI) | —                                                                         |
| `Close`       | não (reexportado puro do Base UI) | —                                                                         |
| `Backdrop`    | sim                               | `bl-dialog-backdrop`                                                      |
| `Popup`       | sim                               | `bl-dialog-popup`                                                         |
| `Title`       | sim                               | `bl-dialog-title`                                                         |
| `Description` | sim                               | `bl-dialog-description`                                                   |
| `Actions`     | sim                               | `bl-dialog-actions` — parte própria do baseline-ui, não existe no Base UI |

### Estados

- `open`
- `starting-style`
- `ending-style`

### Tokens consumidos

| Token                  | Origem                                              |
| ---------------------- | --------------------------------------------------- |
| `font.heading`         | `tokens/primitives.json`                            |
| `radius.lg`            | `tokens/primitives.json`                            |
| `shadow.popup`         | `tokens/primitives.json`                            |
| `space.2`              | `tokens/primitives.json`                            |
| `space.4`              | `tokens/primitives.json`                            |
| `space.5`              | `tokens/primitives.json`                            |
| `space.6`              | `tokens/primitives.json`                            |
| `font.sans`            | `tokens/primitives.json`                            |
| `font-size.md`         | `tokens/primitives.json`                            |
| `font-size.lg`         | `tokens/primitives.json`                            |
| `font-weight.semibold` | `tokens/primitives.json`                            |
| `layer.dialog`         | `tokens/primitives.json`                            |
| `duration.base`        | `tokens/primitives.json`                            |
| `easing.standard`      | `tokens/primitives.json`                            |
| `size.dialog`          | `tokens/primitives.json`                            |
| `color.bg`             | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.text`           | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.text-muted`     | `tokens/semantic.light.json (e semantic.dark.json)` |
| `color.border`         | `tokens/semantic.light.json (e semantic.dark.json)` |
