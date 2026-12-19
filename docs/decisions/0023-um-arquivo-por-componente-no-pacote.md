# 0023 — Um arquivo por componente no pacote

Status: aceito | Data: 2026-12-18

## Contexto

O pacote saía num arquivo só. As peças compostas são exportadas como um grupo
(`Dialog.Root`, `Dialog.Popup`), e nenhuma ferramenta separa um grupo que já foi
juntado. Um produto que usava só o `Button` carregava também o `Combobox`.

## Decisão

O build gera um arquivo por componente, e `dist/index.js` só aponta para eles.
Quem usa continua importando tudo de `baseline-ui`.

## O que muda na prática

JavaScript comprimido, sem contar o React, medido com esbuild:

| Produto usa         | Antes | Agora   |
| ------------------- | ----- | ------- |
| só `Button`         | 96 KB | 3,1 KB  |
| `Button` e `Dialog` | 96 KB | 22,8 KB |

Também passa a ser possível carregar uma peça pesada só quando ela é usada.

## Alternativas rejeitadas

- **Um endereço por componente** (`baseline-ui/button`). Funciona, mas cria um
  segundo jeito de importar, e todo exemplo teria de escolher um.

## Consequências

- O pacote tem mais arquivos; o tamanho quase não muda.
- `'use client'` fica só em `dist/index.js`, o único caminho de entrada.
- O CSS continua num arquivo só: todas as peças juntas pesam pouco.
