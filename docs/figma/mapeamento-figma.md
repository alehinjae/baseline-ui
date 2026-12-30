# Mapeamento baseline-ui → Figma

Este documento define **como** cada conceito do baseline-ui vira um conceito
do Figma quando a ponte for executada (fase 3 do roadmap). A regra geral:
código é a fonte, Figma é uma _saída_ — igual ao CSS.

## Tokens → Variables

| baseline-ui                                         | Figma                                                                |
| --------------------------------------------------- | -------------------------------------------------------------------- |
| `tokens/primitives.json`                            | Coleção **Primitives**, modo único                                   |
| `tokens/semantic.light.json` + `semantic.dark.json` | Coleção **Semantic**, modos **Light** e **Dark**                     |
| alias `{color.zinc.900}`                            | Variable alias apontando para a Variable de Primitives               |
| `$type: color`                                      | Variable de cor                                                      |
| `$type: dimension` (space, radius, font-size)       | Variable numérica (px)                                               |
| `$type: fontWeight`                                 | Variable numérica                                                    |
| `$type: number`                                     | Variable numérica                                                    |
| `$type: duration`, `cubicBezier`                    | Sem Variable nativa — vira anotação                                  |
| `breakpoint.*`                                      | Variable numérica, sem código associado: não vira variável CSS       |
| marca de um produto (`docs/themes.md`)              | Modos próprios nas duas coleções                                     |
| `$type: fontFamily`                                 | Variable de texto com uma fonte só (SF Pro), usada pelos Text Styles |
| `$type: shadow`                                     | Sem Variable nativa — vira Effect Style                              |

Nomes: caminho do token com `/` como separador de grupo — `color.zinc.900`
→ `color/zinc/900`. Isso agrupa visualmente no painel de Variables do Figma
do mesmo jeito que o JSON agrupa.

A restrição validada pelo gerador (semântico é sempre alias de primitivo)
existe também no Figma: as Variables da coleção Semantic **nunca** têm valor
bruto, sempre alias. Mudar o tema inteiro = trocar aliases num modo só.

## Manifest → Componentes

| baseline.manifest.json                       | Figma                                                                                                  |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| componente `kind: single`                    | Component set com properties de variante                                                               |
| `props.variant.values` × `props.size.values` | Variantes do component set (ex.: Button = 4×3 = 12, × estados)                                         |
| `states`                                     | Property adicional `state` (default, hover, focus, disabled...)                                        |
| componente `kind: compound`                  | Um componente por parte estilizada (`Dialog/Popup`, `Field/Control`...), compostos num exemplo montado |
| `parts[].styled: false`                      | Não vira nada no Figma — é só lógica                                                                   |
| `tokens` do componente                       | Cada fill/stroke/radius/text do componente Figma ligado à Variable correspondente, nunca valor solto   |

## Como a ponte executa (fase 3)

Duas rotas possíveis, nesta ordem de preferência:

1. **MCP do Figma** (`generate_figma_design` / `figma_execute` via Plugin
   API): um script lê `tokens/*.json` + `baseline.manifest.json` e cria
   Variables e component sets programaticamente. Vantagem: repetível,
   roda de novo quando os tokens mudarem.
2. **Tokens Studio (plugin)**: importa os JSON W3C direto como Variables;
   componentes ficam manuais. Rota de fallback — menos automação, zero
   código.

Em ambas, **nada é desenhado "de memória" no Figma**: se está no Figma e
não está no JSON/manifest, está errado.

## O que foi desenhado (2026-12-23, versão 0.18.0)

O arquivo tem as 2 coleções, 44 Text Styles, 2 Effect Styles e 36 dos 38
componentes do manifest, em páginas por nível. Faltam o LocaleProvider, que não
tem desenho, e o Chat, que está lá só como a tela do chat líquido:

| Página          | Conteúdo                                                                                                                                 |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| 1 · Fundamentos | Cores, paleta, tipografia, espaço, tamanhos, raio, sombra, foco e anotações de movimento                                                 |
| 2 · Átomos      | Text, Badge, Spinner, Button, ButtonLink, InlineButton, Switch, Progress, Checkbox, Chip, Skeleton                                       |
| 3 · Moléculas   | Field, Select, Combobox, NumberField, ToggleGroup, OptionList, Alert, Card, Tabs, Accordion, Popover, Pagination, EmptyState, ScrollArea |
| 4 · Organismos  | Dialog, Drawer, Carousel, ImageViewer, Table e exemplos montados                                                                         |
| 5 · Layout      | Stack, Grid, AppShell, PageHeader, Section, PanelLayout                                                                                  |

Decisões que completam as tabelas acima:

- **Propriedades com o nome das props.** As que existem só no Figma
  (`items`, `position`, `view`, `mostrar …`) dizem isso na descrição.
- **Partes** viram componente próprio quando são reutilizadas
  (`Field/Control`, `Select/Item`, `Dialog/Popup`). As outras são camadas
  com o nome da parte.
- **Conteúdo livre** (`children`, `actions`, `panel`) é um slot.
- **Peças internas** começam com `_` (`_Icon`, `_Fechar`) e ficam fora da
  biblioteca publicada, como no código.
- **`pressed` que só encolhe** (Button, ButtonLink, Tabs, Checkbox) não vira
  variante: é movimento.
- **Tamanhos de computador.** O aumento para 44px no toque fica só no
  código.
- **Transparência** de borda e de fundo é da camada, e não da cor ligada à
  Variable: a da cor se perde quando o modo muda para Dark.
- **Linhas e colunas da Table** são áreas livres. A linha e a célula em
  cartão (`Table/Row (stacked)`, `Table/Cell (stacked)`) são componentes à
  parte no Figma; no código são as mesmas, e mudam sozinhas com a largura.
- **Linha do InlineButton e do nome na Table** é uma camada, e não o
  sublinhado do texto: no Figma, a propriedade de texto repete o sublinhado
  em todas as variantes.
- **Borda que esmaece no ScrollArea** é uma máscara, sem cor de Variable.
- **`disabled` de Tabs e Accordion** não foi desenhado: o CSS ainda não tem
  aparência própria para ele.

Conferência: os valores das Variables foram comparados com `tokens/*.json`
(171 iguais; fontes, sombras, durações e curvas ficam fora da conta) e a
lista de componentes, com o manifest. A atualização ainda é manual.

## O que ainda não está coberto

- Tipografia composta (Text Styles completos: família+tamanho+peso+altura
  de linha) — hoje os tokens são atômicos; compor em `$type: typography`
  quando houver mais de um contexto tipográfico.
- Tokens de componente (ex.: dimensões do trilho do Switch) — hoje são
  variáveis CSS locais (`--_thumb`); promover quando ganharem variação.
