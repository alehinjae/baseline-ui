import { expect, test, type Page } from '@playwright/test'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { inicio } from '../src/textos/areas/inicio'
import { ativarExemplos, manifest, nomes } from './apoio'

const lerJson = (arquivo: string) =>
  JSON.parse(readFileSync(new URL(`../src/textos/${arquivo}`, import.meta.url), 'utf8'))
const exemplosEmIngles: Record<string, string> = lerJson('exemplos.en.json')
const traducoes = lerJson('manifest.en.json')

/** Todo texto que um componente mostra no site: o resumo, as regras, as teclas, os exemplos, as opções. */
const textosDoManifest = (nome: string) => {
  const c = manifest.components[nome] as unknown as {
    usage: {
      summary: string
      useWhen: string[]
      avoidWhen: { when: string; instead: string }[]
      rules: { rule: string }[]
      keyboard?: { keys: string; action: string }[]
      examples: { title: string }[]
    }
    props?: Record<string, { guide?: Record<string, string> }>
  }
  const u = c.usage
  return [
    u.summary,
    ...u.useWhen,
    ...u.avoidWhen.flatMap((a) => [a.when, a.instead]),
    ...u.rules.map((r) => r.rule),
    ...(u.keyboard ?? []).flatMap((k) => [k.keys, k.action]),
    ...u.examples.map((e) => e.title),
    ...Object.values(c.props ?? {}).flatMap((p) => Object.values(p.guide ?? {})),
  ]
}

test('todo texto dos componentes tem tradução, e nenhuma tradução sobra', () => {
  const emIngles = traducoes as Record<string, Record<string, string>>
  for (const nome of nomes) {
    const atuais = new Set(textosDoManifest(nome))
    const faltando = [...atuais].filter((pt) => !emIngles[nome]?.[pt])
    expect(faltando, `${nome}: traduza em site/src/textos/manifest.en.json`).toEqual([])
    const sobrando = Object.keys(emIngles[nome] ?? {}).filter((pt) => !atuais.has(pt))
    expect(sobrando, `${nome}: o texto mudou no manifest; tire a tradução velha`).toEqual([])
  }
})

/** Todas as páginas geradas, achadas na pasta do build: nenhuma fica de fora do teste. */
function paginasGeradas(pasta = 'dist', base = ''): string[] {
  return readdirSync(join(pasta, base), { withFileTypes: true }).flatMap((item) => {
    const caminho = `${base}/${item.name}`
    if (item.isDirectory()) return paginasGeradas(pasta, caminho)
    return item.name === 'index.html' ? [`${base}/`] : []
  })
}
const todas = paginasGeradas()
const telas = todas.filter((p) => /^(\/en)?\/telas\//.test(p))
const paginas = todas.filter((p) => !telas.includes(p))

/** Textos visíveis que não vêm do catálogo. Ficam de fora os exemplos, o código e os dados. */
const soltos = (page: Page) =>
  page.evaluate(() => {
    const achados: string[] = []
    const andar = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    for (let no = andar.nextNode(); no; no = andar.nextNode()) {
      const texto = no.textContent?.trim()
      const pai = no.parentElement
      if (!texto || !pai) continue
      if (pai.closest('[data-previa], [data-dado], code, pre, script, style, template')) continue
      if (pai.checkVisibility() && !pai.closest('[data-texto]')) achados.push(texto)
    }
    return achados
  })

/** O que um exemplo ou um componente escreveria em português. */
const portuguesDosExemplos = new Set([
  ...Object.entries(exemplosEmIngles as Record<string, string>)
    .filter(([pt, en]) => pt !== en)
    .map(([pt]) => pt),
  ...['Carregando', 'Fechar', 'Anterior', 'Próximo', 'Próxima', 'Remover', 'Diminuir', 'Aumentar'],
  ...['Paginação', 'Pular para o conteúdo', 'Imagem anterior', 'Próxima imagem'],
])

/** Textos e rótulos dentro dos exemplos, como a pessoa lê e como o leitor de tela fala. */
const textosDosExemplos = (page: Page, seletor: string) =>
  page.evaluate((seletor) => {
    const achados: string[] = []
    for (const area of document.querySelectorAll(seletor)) {
      const andar = document.createTreeWalker(area, NodeFilter.SHOW_TEXT)
      for (let no = andar.nextNode(); no; no = andar.nextNode()) {
        const texto = no.textContent?.replace(/\s+/g, ' ').trim()
        if (texto && !no.parentElement?.closest('script, style')) achados.push(texto)
      }
      for (const el of area.querySelectorAll('[aria-label], [placeholder], [alt], [title]'))
        for (const nome of ['aria-label', 'placeholder', 'alt', 'title'])
          if (el.getAttribute(nome)) achados.push(el.getAttribute(nome)!)
    }
    return achados
  }, seletor)

for (const rota of paginas) {
  test(`${rota}: todo texto visível vem do catálogo`, async ({ page }) => {
    await page.goto(rota)
    expect(await soltos(page)).toEqual([])
  })
}

test.describe('em inglês, nada em português', () => {
  let catalogo: { entradas: { chave: string; pt: string; en: string }[] }[] = []
  test.beforeAll(async ({ request }) => {
    catalogo = await (await request.get('/textos.json')).json()
  })
  const semMarcacao = (texto: string) =>
    texto
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1')
      .replaceAll('`', '')
      .replace(/\s+/g, ' ')
      .trim()

  for (const rota of paginas.filter((p) => p.startsWith('/en/'))) {
    test(rota, async ({ page }) => {
      await page.goto(rota)
      await expect(page.locator('html')).toHaveAttribute('lang', 'en')
      const porChave = new Map(
        catalogo.flatMap((a) => a.entradas.map((e) => [e.chave, e] as const)),
      )
      const marcados = await page.evaluate(() =>
        [...document.querySelectorAll<HTMLElement>('[data-texto]')]
          .filter((el) => el.checkVisibility())
          .map((el) => ({
            chaves: el.dataset.texto!.split(' '),
            texto: el.textContent?.replace(/\s+/g, ' ').trim() ?? '',
          })),
      )
      const emPortugues = marcados.filter(({ chaves, texto }) =>
        chaves.some((c) => {
          const e = porChave.get(c)
          return e && e.pt !== e.en && texto === semMarcacao(e.pt) && texto !== semMarcacao(e.en)
        }),
      )
      expect(emPortugues).toEqual([])
      await ativarExemplos(page)
      const exemplos = await textosDosExemplos(page, '[data-previa]')
      expect(exemplos.filter((t) => portuguesDosExemplos.has(t))).toEqual([])
    })
  }

  for (const rota of telas.filter((p) => p.startsWith('/en/'))) {
    test(rota, async ({ page }) => {
      await page.goto(rota)
      await expect(page.locator('html')).toHaveAttribute('lang', 'en')
      const exemplos = await textosDosExemplos(page, 'body')
      expect(exemplos.filter((t) => portuguesDosExemplos.has(t))).toEqual([])
    })
  }
})

test('as duas versões têm as mesmas páginas', () => {
  const sem = (p: string) => p.replace(/^\/en\//, '/')
  // a 404 em português é o 404.html da raiz, que o servidor entrega a qualquer endereço
  const pt = todas.filter((p) => !p.startsWith('/en/'))
  const en = todas.filter((p) => p.startsWith('/en/') && p !== '/en/404/').map(sem)
  expect(en.sort()).toEqual(pt.sort())
})

test('o idioma fica escondido até o mouse passar pelo cabeçalho, e leva à mesma página', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/')
  const link = page.getByRole('link', { name: 'English' })
  const opacidade = () => link.evaluate((el) => Number(getComputedStyle(el).opacity))
  await page.mouse.move(600, 600)
  await expect.poll(opacidade).toBe(0)
  await page.locator('.topo .marca').hover()
  await expect.poll(opacidade).toBe(1)
  await page.mouse.move(600, 600)
  await expect.poll(opacidade).toBe(0)
  // pelo teclado também aparece
  await link.focus()
  await expect.poll(opacidade).toBe(1)
  await link.click()
  await expect(page).toHaveURL('/en/')
  await page.getByRole('link', { name: 'Português' }).click()
  await expect(page).toHaveURL('/')
})

test.describe('no celular', () => {
  test.use({ viewport: { width: 375, height: 800 }, isMobile: true, hasTouch: true })
  test('o idioma fica sempre à vista', async ({ page }) => {
    await page.goto('/')
    const link = page.getByRole('link', { name: 'English' })
    await expect.poll(() => link.evaluate((el) => Number(getComputedStyle(el).opacity))).toBe(1)
  })
})

test('a página Textos conta onde cada texto aparece', async ({ page }) => {
  await page.goto('/textos/')
  await expect(page.getByRole('status').filter({ hasText: 'textos no catálogo' })).toBeVisible({
    timeout: 20_000,
  })
  await page.getByRole('button', { name: 'Palavras' }).click()
  // o menu, o título da galeria e o rótulo da lista em cada componente
  await page.getByRole('button', { name: /^Componentes 3 sentidos/ }).click()
  const sentidos = page.getByRole('list', { name: 'Sentidos' })
  await expect(sentidos.getByRole('button')).toHaveCount(3)
  await expect(page.locator('.mapa-folha')).toHaveText([/^Todas as \d+ páginas$/])
  await sentidos.getByRole('button', { name: /Início/ }).click()
  await expect(page.locator('.mapa-folha')).toHaveText(['Início'])
})

test('o modo textos marca os textos de qualquer página e mostra o outro idioma', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/textos/')
  await expect(page.locator('astro-island')).not.toHaveAttribute('ssr')
  await page.getByRole('button', { name: 'Ligar o modo textos' }).click()
  await expect(page.getByRole('button', { name: 'Desligar o modo textos' })).toBeVisible()
  await page.goto('/')
  await expect(page.locator('html')).toHaveClass(/modo-textos/)
  await page.locator('.abertura h1').hover()
  await expect(page.locator('[data-texto-dica]')).toContainText(inicio.entradas.titulo.en)
  await page.getByRole('button', { name: 'Desligar' }).click()
  await expect(page.locator('html')).not.toHaveClass(/modo-textos/)
  await page.reload()
  await expect(page.locator('html')).not.toHaveClass(/modo-textos/)
})
