# Estudo: AI for UI (aiforui.dev)

Data: 2026-12-18 | Situação: itens 1 e 2 adotados na [spec 0009](../specs/0009-long-text-and-touch/spec.md)

Este estudo compara o material aberto de [aiforui.dev](https://aiforui.dev/)
com o baseline-ui e separa o que vale usar. Adotar qualquer item pede uma
decisão à parte e, quando for trabalho grande, uma spec.

## Resumo

- **A base já coincide.** Tokens em duas camadas, regra de quando não usar cada
  componente, apelidos para o que não existe e conferência automática já estão
  no baseline-ui.
- **O material ajudou a achar falhas reais.** Com textos longos ou muitas abas
  numa tela de 320px, quatro componentes passam da largura da tela e dois quebram mal.
- **A maior lacuna é o movimento.** Durações e curvas estão escritas à mão em
  cada componente, sem token nem regra.
- **Recomendação:** corrigir primeiro os textos longos e o toque no celular
  (feito na spec 0009). Depois, criar os tokens de movimento.

## O que é o material

O autor é Emil Kowalski, criador do Sonner (avisos) e do Vaul (gavetas). O site
tem duas partes:

| Parte           | O que tem                                                                                       | Lido?                                                   |
| --------------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| Aberta          | 22 páginas de skills, 4 fluxos de trabalho, 2 artigos, 16 prompts, novidades e páginas de apoio | Sim, com as ressalvas do fim                            |
| Repositório     | [emilkowalski/skills](https://github.com/emilkowalski/skills), licença MIT, commit `82d613b`    | Regras principais; não todos os arquivos complementares |
| Curso (US$ 399) | 25 aulas e 26 skills exclusivas                                                                 | Não, pede conta                                         |

O curso tem uma parte sobre design systems. Dela só conhecemos o que a página de
venda e as novidades contam.

## O que testamos no baseline-ui

Montamos uma página com os componentes da versão 0.10.0 e dados difíceis, no
Chrome, simulando um celular de 320px. A página de teste não entrou no projeto.

| Onde            | O que acontece                                                                                | Medida                   |
| --------------- | --------------------------------------------------------------------------------------------- | ------------------------ |
| Tabs            | Seis abas alargam a página inteira, em vez de rolar dentro da lista                           | 514px numa tela de 320px |
| Alert           | E-mail longo sem hífen passa da tela                                                          | 497px                    |
| Card com Text   | Mesmo caso                                                                                    | 477px                    |
| Stack em linha  | Mesmo caso; com um e-mail que tem hífen, o botão ao lado ainda passa 11px da margem           | 542px                    |
| Dialog          | E-mail longo no título invade a margem interna e encosta na borda; os botões também a invadem | 18px nos botões          |
| Badge           | Texto longo quebra em duas linhas                                                             | 38px de altura           |
| Botões no toque | Depois do toque, o botão continua com a aparência de cursor em cima                           | opacidade presa em 0,85  |
| Botões          | Pressionar não muda nada em relação a passar o cursor                                         | estilos iguais           |
| Field           | A mensagem de erro empurra o botão de enviar para baixo                                       | 25px                     |
| Field           | O texto do campo tem 14px; segundo o material, o iPhone amplia a página abaixo de 16px        | 14px                     |

**O que passou no teste:**

- Button quebra o rótulo longo em duas linhas sem sair da tela.
- Accordion não alargou a página. Não conferimos se o texto fica cortado.
- Fechar o Dialog no meio da abertura não causa salto, e o foco volta ao botão.
- Abrir o Dialog não desloca a página quando a barra de rolagem some.

O teste simula o toque. A ampliação do campo e a sensação do toque ainda
precisam de um celular de verdade.

## O que já temos

| Ideia do material                             | No baseline-ui                                                 |
| --------------------------------------------- | -------------------------------------------------------------- |
| Tokens em duas camadas                        | `tokens/`, ADR 0004                                            |
| Dizer quando não usar um componente           | `usage.avoidWhen` no manifest                                  |
| Apelidos e limites para a IA não inventar     | `notAvailable` e `rules` no manifest                           |
| Conferência automática do sistema             | `check-manifest`, `check-contrast`, testes                     |
| Base UI para os componentes com comportamento | ADR 0001; é também a escolha do autor                          |
| Nunca usar `transition: all`                  | Nenhum caso em `src/`                                          |
| Transições que podem ser interrompidas        | Dialog, Switch e Accordion usam `transition`, não `@keyframes` |
| Respeitar quem pede menos movimento           | `src/reduced-motion.css`, ADR 0008                             |
| Janela que cabe na área visível do celular    | `dvh` e rolagem interna no Dialog                              |

## O que vale adotar

Em ordem de prioridade. O esforço é relativo entre os itens.

### 1. Aguentar textos longos (esforço pequeno)

- Permitir a quebra de textos sem espaço em Text, Alert e Dialog.
- Fazer a lista de Tabs rolar dentro dela mesma.
- Deixar os botões do Dialog descerem de linha quando não couberem.
- Decidir o que o Badge faz: ficar numa linha só ou quebrar.
- Guardar os dados difíceis como teste, junto dos 24 exemplos.

Fonte: [break-ui](https://aiforui.dev/skills/break-ui).

### 2. Toque no celular (esforço pequeno)

- Aplicar os estilos de cursor em cima só onde existe cursor, com
  `@media (hover: hover) and (pointer: fine)`.
- Dar uma resposta visual ao pressionar Button, ButtonLink, Card clicável e Tabs.
- Usar 16px no campo em telas de toque.

Uma garantia nova caberia aqui: todo controle responde ao toque.
Fonte: [mobile-native](https://aiforui.dev/skills/mobile-native).

### 3. Tokens de movimento (esforço médio)

Hoje há três durações (0,12s, 0,15s e 0,3s) e quase sempre a curva `ease`,
repetidas em oito componentes. A proposta é ter poucos tokens com nome de uso:

| Uso               | Ponto de partida do material              |
| ----------------- | ----------------------------------------- |
| Resposta ao toque | 100 a 160ms                               |
| Menus e dicas     | 125 a 250ms                               |
| Janelas           | 200 a 500ms                               |
| Entrar e sair     | curva que começa rápida; saída mais curta |
| Mover na tela     | curva suave nas duas pontas               |
| Mudar de cor      | `ease`                                    |

Os valores finais são escolha nossa, com teste visual. Uma conferência no build
recusaria duração escrita à mão. Isso faria a camada Movimento da página Visão
passar de "parcial" a "pronta" e prepararia os efeitos líquidos. Pede uma ADR.

Fontes: [animate](https://aiforui.dev/skills/animate) e
[review-animations](https://aiforui.dev/skills/review-animations).

### 4. O porquê de cada regra (esforço pequeno)

As regras do manifest dizem o que fazer, e só algumas explicam o motivo. O
material defende registrar sempre a razão, para a IA decidir bem nos casos que a
regra não previu. Seria um campo `why` em `usage.rules`.

Fonte: [Agents with Taste](https://aiforui.dev/agents-with-taste).

## O que vale avaliar depois

| Ideia                                 | Por que interessa                                                                                                                                 | O que falta decidir                                                   |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Verificador para os produtos          | Acusa cor e espaço escritos à mão e dois botões principais juntos. Hoje a regra de um só `solid` por grupo existe, mas ninguém confere no produto | Formato (regra de ESLint ou comando próprio) e em qual produto testar |
| Espaço reservado para o erro do Field | Evita que o botão desça                                                                                                                           | Deixa um vazio em todo formulário; pode ser opcional                  |
| Menos movimento, em vez de nenhum     | O material mantém mudanças de cor e de opacidade                                                                                                  | Muda a ADR 0008, que hoje zera tudo                                   |
| Correções viram regra                 | Cada ajuste pedido à IA vira regra escrita, com motivo e aprovação                                                                                | Onde guardar: manifest, `AGENTS.md` ou `DESIGN.md`                    |
| Páginas do site em texto para IA      | Cada página ganha uma versão `.md`                                                                                                                | Só faz sentido quando o site abrir ao público                         |
| Regras de material translúcido        | Contraste, camadas e alternativa opaca para quem pede menos transparência ajudam na camada Material                                               | Depende dos tokens de movimento e de um protótipo                     |
| Próximos componentes                  | Dicas e menus crescem a partir do botão que os abriu; a segunda dica seguida abre sem espera                                                      | Entra junto com Tooltip, Popover e Menu                               |
| Avisos (Toast)                        | O autor recomenda a própria biblioteca, o Sonner                                                                                                  | Comparar com o Toast do Base UI, que não soma dependência             |

Fontes: [learn-taste](https://aiforui.dev/skills/learn-taste),
[apple-design](https://aiforui.dev/skills/apple-design),
[fix-layout-shift](https://aiforui.dev/skills/fix-layout-shift),
[pick-ui-library](https://aiforui.dev/skills/pick-ui-library) e
[início](https://aiforui.dev/).

## O que não serve agora

- **Copiar as skills para o pacote.** São instruções gerais, em inglês, e
  disputariam espaço com as nossas regras. Melhor trazer as ideias úteis para o
  manifest.
- **Biblioteca de animação (Motion).** Nenhum componente atual precisa de mola
  ou de gesto de arrastar. Reavaliar com os efeitos líquidos.
- **Listas das outras bibliotecas.** Tailwind, zustand e afins são escolhas de
  cada produto, não do design system.
- **Skill para Expo.** O baseline-ui só atende à web.
- **Comprar o curso.** A parte aberta já cobre o que precisamos agora.

## Limites do estudo

- As aulas pagas não foram lidas.
- Das skills, lemos por inteiro as ligadas a componentes, toque, textos longos e
  movimento. De outras, só as regras principais ou a página de apresentação.
- Os números de duração e curva são a opinião de um autor experiente, não uma
  norma. Servem como ponto de partida.
- Safari, Firefox e aparelhos reais não foram testados.
- Este texto é um resumo próprio. Se algum trecho ou código do repositório for
  usado, a licença MIT pede manter o aviso de autoria.
