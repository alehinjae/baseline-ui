# 0012 — prebuilt-package

Status: active
Owner: alehinjae
Related: ADR 0020

## Problema

Quem instala com `--ignore-scripts` recebe o pacote sem `dist/`, sem nenhum
componente.

## Objetivos

- Cada versão tem um arquivo pronto, montado pelo GitHub e não por um computador.
- A instalação por esse arquivo não roda script.

## Não-objetivos

- Publicar num registro de pacotes.

## Critério de aceite

- O arquivo instalado com `--ignore-scripts` num projeto vazio renderiza um
  componente e compila uma marca.
- A etiqueta diferente da versão faz o envio falhar.

## Por que essa ordem

Fecha a fundação: os produtos só conseguem usar o resto se a instalação funcionar.
