# Site do baseline-ui

Mostra os componentes ao vivo e a visão do projeto. Lê o manifest e os
exemplos da raiz: para mudar o que aparece sobre um componente, mude lá.

```bash
cd site
npm install
npm run dev      # abre em http://localhost:4321
npm run check    # tipos
npm run build    # gera dist/
npm run test     # Playwright sobre o dist/, com o Chrome instalado
```

Em `npm run dev`, `/casos/<componente>/` mostra cada componente com texto
longo. Essas páginas existem só no desenvolvimento e nos testes (ADR 0017).

A cada mudança na `main`, a Cloudflare gera e publica o site em
`baseline.injae.me`. O acesso é fechado por uma regra do Cloudflare Access.

`/laboratorio/` mostra ideias em teste, separadas por categoria, que não fazem
parte do pacote. Para incluir uma, siga o
[ADR 0026](../docs/decisions/0026-laboratorio-no-site-separado-do-pacote.md).

O botão **Marca**, no topo, troca para a marca fictícia de
`examples/theme/`. Os testes passam pelas duas.

As decisões estão no [ADR 0016](../docs/decisions/0016-site-neste-repositorio-com-astro.md).
