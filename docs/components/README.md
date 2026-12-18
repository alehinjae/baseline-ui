<!-- ARQUIVO GERADO — não edite à mão. Fonte: baseline.manifest.json. -->

# Componentes (20)

| Componente                      | Para que serve                                                                    |
| ------------------------------- | --------------------------------------------------------------------------------- |
| [Accordion](./Accordion.md)     | Lista de títulos que abrem e fecham o próprio conteúdo.                           |
| [Alert](./Alert.md)             | Mensagem sobre o estado do sistema, perto de onde importa.                        |
| [Badge](./Badge.md)             | Etiqueta curta que classifica um item.                                            |
| [Button](./Button.md)           | Dispara uma ação na própria tela: salvar, enviar, abrir um diálogo.               |
| [ButtonLink](./ButtonLink.md)   | Leva a outra página ou endereço, com a aparência de um botão.                     |
| [Card](./Card.md)               | Superfície que agrupa informações de um mesmo item.                               |
| [Checkbox](./Checkbox.md)       | Marca ou desmarca um item, sozinho ou numa lista.                                 |
| [Combobox](./Combobox.md)       | Campo de texto que sugere opções enquanto a pessoa digita.                        |
| [Dialog](./Dialog.md)           | Interrompe a tela para uma decisão ou tarefa curta, com o foco preso dentro dele. |
| [Field](./Field.md)             | Campo de texto com rótulo, ajuda e erro ligados entre si.                         |
| [Grid](./Grid.md)               | Distribui itens em colunas de mesma largura.                                      |
| [NumberField](./NumberField.md) | Campo para quantidade ou valor, com limites e formato do idioma.                  |
| [Progress](./Progress.md)       | Mostra quanto de uma tarefa já foi feito.                                         |
| [Select](./Select.md)           | Escolhe uma opção numa lista que abre ao toque.                                   |
| [Spinner](./Spinner.md)         | Indica espera sem previsão de término.                                            |
| [Stack](./Stack.md)             | Empilha elementos em coluna ou linha, com espaço igual entre eles.                |
| [Switch](./Switch.md)           | Liga ou desliga uma configuração, com efeito imediato.                            |
| [Tabs](./Tabs.md)               | Alterna entre seções do mesmo assunto, mostrando uma por vez.                     |
| [Text](./Text.md)               | Todo texto da interface: títulos, parágrafos e legendas.                          |
| [ToggleGroup](./ToggleGroup.md) | Mostra poucas opções lado a lado, para marcar uma ou várias.                      |

## O que ainda não existe

Nomes comuns em outras bibliotecas que o baseline-ui **não** exporta.

| Nome               | O que fazer                                                                        |
| ------------------ | ---------------------------------------------------------------------------------- |
| `Input`            | Use `Field.Control`.                                                               |
| `Textarea`         | Use `<Field.Control render={<textarea />} />`.                                     |
| `Label`            | Use `Field.Label`.                                                                 |
| `Form`             | Use um `<form>` comum, com o padrão do exemplo `Field/formulario`.                 |
| `Modal`            | Use Dialog.                                                                        |
| `Autocomplete`     | Use Combobox.                                                                      |
| `SegmentedControl` | Use ToggleGroup com `attached`.                                                    |
| `Dropdown`         | Para escolher um valor, use Select.                                                |
| `AlertDialog`      | Use Dialog com `disablePointerDismissal`.                                          |
| `Link`             | Use `<a>`. Para dar cara de botão, use ButtonLink.                                 |
| `IconButton`       | Use Button com `aria-label`.                                                       |
| `Heading`          | Use Text com `variant="h1"` a `h4`.                                                |
| `Box`              | Use Stack, Grid ou Card.                                                           |
| `Tag`              | Use Badge.                                                                         |
| `Radio`            | Ainda não existe. Para poucas opções, use ToggleGroup; para mais, Select.          |
| `Menu`             | Ainda não existe. Use o componente do seu produto, vestido com os tokens `--bl-*`. |
| `Tooltip`          | Ainda não existe. Use o componente do seu produto, vestido com os tokens `--bl-*`. |
| `Popover`          | Ainda não existe. Use o componente do seu produto, vestido com os tokens `--bl-*`. |
| `Toast`            | Ainda não existe. Para mensagens na própria tela, use Alert.                       |
| `Table`            | Ainda não existe. Use `<table>` com os tokens `--bl-*`.                            |
