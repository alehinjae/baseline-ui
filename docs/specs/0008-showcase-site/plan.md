# 0008 — showcase-site — Plan

## Abordagem

- `site/`, neste repositório, com `package.json` próprio. Separado da raiz
  porque a instalação pelo GitHub baixa as `devDependencies` da raiz: o
  gerador do site pesaria em toda instalação dos produtos.
- Astro gera HTML pronto; React só entra nos exemplos, quando aparecem na
  tela. Lê `baseline.manifest.json`, `examples/`, `tokens/`,
  `docs/guarantees.json` e `CHANGELOG.md`.
- `baseline-ui` aponta para `src/index.ts`: o site mostra o código atual.
- Cloudflare Workers só com arquivos estáticos, sem servidor nem banco.

### Testado antes de planejar (2026-12-18)

Um protótipo descartável gerou as 15 páginas a partir do manifest e dos
exemplos reais, em menos de 2 s, sem instalar nada na raiz. O JavaScript
somou cerca de 107 kB compactados por página, quase todo React e Base UI.

## Decisões

Aprovadas em 2026-12-18. Gerador, visual e lugar do código → ADR 0016.

| Decisão    | Recomendação                           | Alternativas                                      |
| ---------- | -------------------------------------- | ------------------------------------------------- |
| Gerador    | Astro                                  | Storybook: pesado e com visual próprio            |
| Visual     | O próprio baseline-ui, sem tema extra  | Identidade própria para o site                    |
| Endereço   | `baseline.injae.me`                    | `baseline-ui.aleinjae.workers.dev`, outro domínio |
| Acesso     | Fechado até a aprovação, depois aberto | Aberto desde o início                             |
| Publicação | Workers Builds, ligado ao GitHub       | GitHub Actions com uma chave guardada             |

## Entregas

1. **Visão e componentes:** manifesto, estrutura, tela geral, página de cada um e tema claro e
   escuro. Testes em navegador real no CI.
2. **No ar, fechado:** endereço, acesso e atualização automática.
3. **Restante:** fundamentos, IA, qualidade e novidades.
4. **Abertura:** revisão final e retirada da restrição de acesso.

Cada entrega é um PR e para na aprovação do visual.

## Verificação

- CI: build do site e Playwright com axe em todas as páginas, nos dois temas.
- `npm run check-package`: o pacote continua sem o site.

## Riscos / rollback

- **Faltam peças para a navegação:** não há menu, link comum nem tabela. O
  site usa HTML com os tokens; o que se repetir vira candidato a componente.
- **Site e pacote divergirem:** o site mostra a `main`, que pode estar à
  frente da última versão. Cada página informa a versão.
- Desfazer é apagar `site/` e o Worker: nada no pacote depende deles.
