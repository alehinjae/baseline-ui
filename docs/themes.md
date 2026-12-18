# Criar a marca de um produto

Cada produto tem um arquivo de marca. Ele diz só o que muda: cores, letra,
cantos, espaço, sombra, altura dos controles e movimento. O resto vem do
baseline-ui. O arquivo mora **no produto**, nunca neste repositório
([ADR 0018](./decisions/0018-marca-por-arquivo-compilado-no-produto.md)).

## Passo a passo

1. Copie [`examples/theme/feira.theme.json`](../examples/theme/feira.theme.json)
   para o seu projeto e troque `name`.
2. Deixe só o que a sua marca muda. Um arquivo só com cantos já vale.
3. Gere o CSS, antes do build do produto:

   ```bash
   npx baseline-theme marca.json marca.css
   ```

4. Importe os dois no layout raiz, em qualquer ordem:

   ```tsx
   import 'baseline-ui/styles.css'
   import './marca.css'
   ```

O comando não grava nada se houver erro. Ele recusa contraste abaixo do mínimo,
no claro ou no escuro, e diz qual par falhou.

## O arquivo

| Campo           | O que tem                                                                       |
| --------------- | ------------------------------------------------------------------------------- |
| `name`          | minúsculas, números e hífen                                                     |
| `primitives`    | as cores da marca, com nomes novos, e os valores trocados de tokens que existem |
| `light`, `dark` | para qual cor cada função aponta: `bg`, `text`, `accent`…                       |

- Uma função trocada em `light` precisa existir em `dark`, e vice-versa.
- Cor vai em `#rrggbb`, medida em `px` e duração em `ms`.

## O que nenhuma marca muda

- Comportamento: teclado, foco e leitor de tela.
- O anel de foco e a ordem entre camadas (`layer.*`).
- O alvo de 44px em tela de toque.
- Menos movimento, quando a pessoa pede.
- Letra de campo com 16px ou mais no toque: abaixo disso, o iPhone amplia a página.

## Com Tailwind ou um CSS que zera estilos

O baseline-ui fica todo em camadas CSS. Declare a ordem uma vez, na primeira
linha do seu CSS:

```css
@layer theme, base, baseline, components, utilities;
```

Assim, o reset (`base`) não apaga os componentes, e as classes utilitárias ainda
vencem. CSS **fora** de camada vence tudo: uma regra solta como
`a { color: inherit }` muda a cor do `ButtonLink`. Ponha regras de tag numa
camada antes de `baseline` ([ADR 0019](./decisions/0019-estilos-em-camadas-css.md)).
