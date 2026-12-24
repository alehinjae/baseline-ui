# Posicionamento

> **baseline-ui é o design system onde acessibilidade não é revisada —
> é compilada: toda garantia (contraste, motion, estrutura) é um
> contrato verificado no build, não uma diretriz em documentação, num
> projeto pequeno o bastante pra uma pessoa entender cada linha.**

Escrito em 2026-08-12, depois que os dois últimos gaps que impediam essa
frase de ser 100% verdadeira fecharam (spec
[0002](./specs/0002-accessibility-contract-completion/spec.md), ADR
[0010](./decisions/0010-switch-44x44-via-pseudo-elemento.md)).

## Por que essa diferenciação é real, não marketing

Comparado com o que o mercado faz hoje (pesquisado e verificado, não
assumido — ver `docs/decisions/0009-*.md` e a spec 0001):

| Referência                                  | O que tem                                                          | O que falta pra ser isto                                                                                                                                                                                       |
| ------------------------------------------- | ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Radix / Base UI                             | Comportamento e ARIA impecáveis                                    | Zero opinião sobre tokens, contraste ou contrato — é só a camada de baixo                                                                                                                                      |
| shadcn/ui                                   | "Copie e seja dono do código"                                      | Nenhuma verificação embutida — contraste, motion, hit-area ficam por conta de quem copia                                                                                                                       |
| `ds-audit` (Southleft)                      | Audita 6 categorias, inclusive a11y                                | A própria ferramenta admite: _"reflects tooling adoption and static JSX checks only... requires runtime testing... that this tool does not perform"_ — auditoria externa, opcional, não trava build de ninguém |
| `ds-contracts-poc` (Southleft)              | Contrato único gera código+Figma, com differ provando consistência | Release-candidate, só 8% dos componentes testados com fidelidade alta, nunca cobre lógica de runtime — decisão de design permanente deles                                                                      |
| `Guardian` (liquid-interface-design-system) | A ideia certa: contrato verificado em DOM vivo                     | Pesquisa/protótipo — roda manual em `file://`, nunca integrado a um pipeline de build real                                                                                                                     |
| Material / Carbon / Polaris                 | Cobertura enorme, maduro                                           | Grande demais pra uma pessoa dominar; garantia vive em guideline de documentação, não em script que falha o build                                                                                              |

## As garantias, e onde cada uma é verificada de verdade

| Garantia                                                                      | Onde é verificada                                                                                                   | Falha o build?                        |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| Contraste da marca de cada produto                                            | `baseline-theme`, o comando que gera o CSS da marca                                                                 | Sim — o comando não grava o arquivo   |
| Nenhuma peça ou visual inventado na tela de cada produto                      | `baseline-check`, o comando que o produto liga no build e no CI                                                     | Sim — no produto que o ligou          |
| Só tokens no CSS dos componentes                                              | `scripts/check-css.mjs`                                                                                             | Sim — `npm run build`                 |
| Contraste WCAG AA (texto e não-textual)                                       | `scripts/check-contrast.mjs`                                                                                        | Sim — `npm run build`                 |
| Manifest completo (nomes, classes, tokens citados, regras e exemplos existem) | `scripts/check-manifest.mjs`                                                                                        | Sim — `npm run build`                 |
| Acessibilidade estrutural (nome acessível, ARIA, foco)                        | `jest-axe` na suíte de testes                                                                                       | Sim — `npm run test`                  |
| Alvo de 44px no toque em botão, aba, campo, Accordion e Switch                | `site/tests/resistencia.e2e.ts`, nas duas marcas                                                                    | Sim — CI                              |
| Área de toque ≥ 44×44 do Switch (AAA/Apple HIG)                               | `site/tests/garantias.e2e.ts`, em navegador real ([ADR 0010](./decisions/0010-switch-44x44-via-pseudo-elemento.md)) | Sim — CI                              |
| `prefers-reduced-motion` tratado em todo componente                           | `src/reduced-motion.test.ts` (a regra existe) e `site/tests/garantias.e2e.ts` (o navegador obedece)                 | Sim — `npm run test` e CI             |
| Foco visível pelo teclado nos exemplos                                        | `site/tests/garantias.e2e.ts`, em navegador real                                                                    | Sim — CI                              |
| Lint, formatação, tipos                                                       | ESLint, Prettier, `tsc`                                                                                             | Sim — CI (`.github/workflows/ci.yml`) |

As duas primeiras valem no produto. `baseline-init` liga a segunda e o aviso de versão
nova por PR ([como](./setup.md)).

## O que ainda não está 100% automatizado, com honestidade

- **Área de toque** é medida num celular simulado. Cartão clicável e link no
  meio de um texto não têm mínimo.
- **Props e variantes do manifest** não são comparadas com o código
  automaticamente.
- **Navegadores**: os testes rodam só no Chromium. Safari, Firefox e
  leitor de tela dependem de uma pessoa.

Essas ressalvas ficam registradas de propósito — a promessa da
frase de pitch é sobre **ter um contrato verificável**, não sobre nunca
ter limitação nenhuma. Uma alegação sem ressalva, aqui, seria a mesma
falha que os concorrentes pesquisados cometem.
