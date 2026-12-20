import { catalogo } from '../textos'

/** O catálogo inteiro em JSON: os testes do site conferem as páginas com ele. */
export const GET = () =>
  new Response(JSON.stringify(catalogo), { headers: { 'Content-Type': 'application/json' } })
