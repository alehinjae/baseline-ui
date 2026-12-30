<!-- ARQUIVO GERADO — não edite à mão. Fonte: baseline.manifest.json. -->

# Componentes (38)

| Componente                            | Para que serve                                                                                                                |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| [Accordion](./Accordion.md)           | Lista de títulos que abrem e fecham o próprio conteúdo.                                                                       |
| [Alert](./Alert.md)                   | Mensagem sobre o estado do sistema, perto de onde importa.                                                                    |
| [AppShell](./AppShell.md)             | Moldura da página: topo, conteúdo, rodapé e o atalho para pular ao conteúdo.                                                  |
| [Badge](./Badge.md)                   | Etiqueta curta que classifica um item.                                                                                        |
| [Button](./Button.md)                 | Dispara uma ação na própria tela: salvar, enviar, abrir um diálogo.                                                           |
| [ButtonLink](./ButtonLink.md)         | Leva a outra página ou endereço, com a aparência de um botão.                                                                 |
| [Card](./Card.md)                     | Superfície que agrupa informações de um mesmo item.                                                                           |
| [Carousel](./Carousel.md)             | Vários itens no espaço de um, que passam com botões, com o dedo ou com o teclado.                                             |
| [Chat](./Chat.md)                     | Conversa entre duas pessoas, com o campo de escrever. Mensagens seguidas da mesma pessoa se juntam, e a enviada sai do campo. |
| [Checkbox](./Checkbox.md)             | Marca ou desmarca um item, sozinho ou numa lista.                                                                             |
| [Chip](./Chip.md)                     | Uma escolha que está valendo e pode ser removida com um toque.                                                                |
| [Combobox](./Combobox.md)             | Campo de texto que sugere opções enquanto a pessoa digita.                                                                    |
| [Dialog](./Dialog.md)                 | Interrompe a tela para uma decisão ou tarefa curta, com o foco preso dentro dele.                                             |
| [Drawer](./Drawer.md)                 | Painel preso à borda da tela, para ajustar algo sem sair da página.                                                           |
| [EmptyState](./EmptyState.md)         | Explica por que não há nada na tela e o que fazer.                                                                            |
| [Field](./Field.md)                   | Campo de texto com rótulo, ajuda e erro ligados entre si.                                                                     |
| [Grid](./Grid.md)                     | Distribui itens em colunas de mesma largura.                                                                                  |
| [ImageViewer](./ImageViewer.md)       | Abre imagens grandes por cima da página, com botões dos lados e miniaturas embaixo.                                           |
| [InlineButton](./InlineButton.md)     | Botão com cara de texto, para o meio de uma frase.                                                                            |
| [LocaleProvider](./LocaleProvider.md) | Muda o idioma dos textos que os componentes escrevem sozinhos: Fechar, Carregando, Página 2 de 5.                             |
| [NumberField](./NumberField.md)       | Campo para quantidade ou valor, com limites e formato do idioma.                                                              |
| [OptionList](./OptionList.md)         | Lista com uma opção por linha, que mostra qual está valendo.                                                                  |
| [PageHeader](./PageHeader.md)         | Título da página, com resumo e ações que valem para ela toda.                                                                 |
| [Pagination](./Pagination.md)         | Passa de uma página de resultados para a outra.                                                                               |
| [PanelLayout](./PanelLayout.md)       | Um painel estreito ao lado do conteúdo, que se adapta ao espaço.                                                              |
| [Popover](./Popover.md)               | Balão com uma explicação ou detalhe, preso a quem o abriu.                                                                    |
| [Progress](./Progress.md)             | Mostra quanto de uma tarefa já foi feito.                                                                                     |
| [ScrollArea](./ScrollArea.md)         | Área que rola com a barra flutuando por cima, sem tomar largura do conteúdo.                                                  |
| [Section](./Section.md)               | Trecho da página com título próprio e espaço até o próximo.                                                                   |
| [Select](./Select.md)                 | Escolhe uma opção numa lista que abre ao toque.                                                                               |
| [Skeleton](./Skeleton.md)             | Guarda o lugar do conteúdo enquanto ele carrega.                                                                              |
| [Spinner](./Spinner.md)               | Indica espera sem previsão de término.                                                                                        |
| [Stack](./Stack.md)                   | Empilha elementos em coluna ou linha, com espaço igual entre eles.                                                            |
| [Switch](./Switch.md)                 | Liga ou desliga uma configuração, com efeito imediato.                                                                        |
| [Table](./Table.md)                   | Dados em linhas e colunas, para comparar, com linhas que podem abrir algo e virar cartões.                                    |
| [Tabs](./Tabs.md)                     | Alterna entre seções do mesmo assunto, mostrando uma por vez.                                                                 |
| [Text](./Text.md)                     | Todo texto da interface: títulos, parágrafos e legendas.                                                                      |
| [ToggleGroup](./ToggleGroup.md)       | Mostra poucas opções lado a lado, para marcar uma ou várias.                                                                  |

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
| `Sheet`            | Use Drawer.                                                                        |
| `Sidebar`          | Use PanelLayout.                                                                   |
| `Link`             | Use `<a>`. Para dar cara de botão, use ButtonLink.                                 |
| `IconButton`       | Use Button com `aria-label`.                                                       |
| `Heading`          | Use Text com `variant="h1"` a `h4`.                                                |
| `Box`              | Use Stack, Grid ou Card.                                                           |
| `Tag`              | Use Badge para informar, ou Chip para algo que se remove.                          |
| `Radio`            | Ainda não existe. Para poucas opções, use ToggleGroup; para mais, Select.          |
| `Menu`             | Ainda não existe. Use o componente do seu produto, vestido com os tokens `--bl-*`. |
| `Tooltip`          | Use Popover com `openOnHover`: também abre com o toque.                            |
| `Toast`            | Ainda não existe. Para mensagens na própria tela, use Alert.                       |
| `Slider`           | Para passar imagens, use Carousel. Para escolher um número, use NumberField.       |
| `Lightbox`         | Use ImageViewer.                                                                   |
