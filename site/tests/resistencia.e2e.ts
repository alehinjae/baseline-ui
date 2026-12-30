// Todo componente aguenta texto longo numa tela de 320px e responde ao toque
// (ADR 0017). Os casos ficam em src/components/<Nome>/<Nome>.stress.tsx.
import { expect, test, type Locator, type Page } from '@playwright/test'
import { LONG_PHRASE, LONG_WORD } from '../../src/test/long-content'
import { nomes } from './apoio'

const CASOS = 'http://localhost:4392/casos'
const celular = {
  viewport: { width: 320, height: 700 },
  isMobile: true,
  hasTouch: true,
  deviceScaleFactor: 2,
  // sem transições, cada estado é medido já no valor final
  reducedMotion: 'reduce',
} as const

async function abrir(page: Page, nome: string, marca?: string) {
  const resposta = await page.goto(`${CASOS}/${nome.toLowerCase()}/`)
  if (marca) await page.evaluate((m) => (document.documentElement.dataset.blBrand = m), marca)
  expect(resposta?.status(), `${nome} não tem ${nome}.stress.tsx`).toBe(200)
  await expect(page.locator('astro-island')).not.toHaveAttribute('ssr')
  await expect(page.locator('[class*="bl-"]').first()).toBeVisible()
}

/** Tudo que passa da tela ou do espaço interno de algum componente em volta. */
const medirSobras = (page: Page) =>
  page.evaluate(() => {
    const FOLGA = 1
    const sobras = new Set<string>()
    const largura = document.documentElement.clientWidth
    const sobraDaPagina = document.documentElement.scrollWidth - largura
    if (sobraDaPagina > 0) sobras.add(`a página ganha ${sobraDaPagina}px de rolagem lateral`)

    const rola = (el: Element) => /auto|scroll/.test(getComputedStyle(el).overflowX)
    const conferir = (caixa: DOMRect, inicio: Element | null, quem: string) => {
      // 1px: conteúdo só para leitor de tela, recortado
      if (caixa.width <= 1) return
      for (let el = inicio; el; el = el.parentElement) {
        if (el.matches('[class*="bl-"]')) {
          const e = getComputedStyle(el)
          const fora = el.getBoundingClientRect()
          const esquerda = fora.left + parseFloat(e.borderLeftWidth) + parseFloat(e.paddingLeft)
          const direita = fora.right - parseFloat(e.borderRightWidth) - parseFloat(e.paddingRight)
          // quem rola por dentro pode ter conteúdo mais largo que ele mesmo
          if (rola(el) && el.scrollWidth > el.clientWidth && !el.matches('[role="dialog"]')) return
          const passa = Math.max(esquerda - caixa.left, caixa.right - direita)
          if (passa > FOLGA) sobras.add(`${quem} passa ${Math.round(passa)}px de .${el.className}`)
        }
      }
      const passa = Math.max(-caixa.left, caixa.right - largura)
      if (passa > FOLGA) sobras.add(`${quem} passa ${Math.round(passa)}px da tela`)
    }

    for (const el of document.querySelectorAll('[class*="bl-"]'))
      conferir(el.getBoundingClientRect(), el.parentElement, `.${el.className}`)

    const textos = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    while (textos.nextNode()) {
      const no = textos.currentNode
      if (!no.textContent?.trim() || !no.parentElement?.closest('[class*="bl-"]')) continue
      // texto só para leitor de tela: recortado, não aparece nem ocupa espaço
      if (no.parentElement.getBoundingClientRect().width <= 1) continue
      const trecho = document.createRange()
      trecho.selectNodeContents(no)
      for (const linha of trecho.getClientRects())
        conferir(linha, no.parentElement, `“${no.textContent.trim().slice(0, 24)}”`)
    }
    return [...sobras]
  })

/** A aparência de um controle, com tudo que há dentro dele. */
const aparencia = (controle: Locator) =>
  controle.evaluate((raiz) =>
    [raiz, ...raiz.querySelectorAll('*')]
      .flatMap((el) =>
        [undefined, '::before', '::after'].map((parte) => {
          const e = getComputedStyle(el, parte)
          return [e.opacity, e.transform, e.backgroundColor, e.borderColor, e.boxShadow, e.color]
        }),
      )
      .join('|'),
  )

// de fora, o que ninguém aponta: a saída de 1px que o Base UI põe nas listas para
// leitores de tela, e o atalho que só aparece com o foco do teclado
const controles = (page: Page) =>
  page.locator(
    ':is(.bl-button, .bl-tabs-tab:not([data-active]), .bl-accordion-trigger, .bl-switch, ' +
      '[data-bl-interactive], .bl-checkbox, button, a[href]:not(.bl-app-shell-skip), [role="button"]:not([aria-label="Dismiss"])):visible',
  )

test.describe('no celular', () => {
  test.use(celular)

  for (const nome of nomes) {
    test(`${nome}: texto longo não passa da tela nem da própria caixa`, async ({ page }) => {
      await abrir(page, nome)
      // espera: o que abre por cima da página aparece um instante depois do gatilho
      await expect
        .poll(
          async () => {
            const texto = (await page.locator('body').innerText()).replace(/\s+/g, ' ')
            return texto.includes(LONG_WORD) || texto.includes(LONG_PHRASE)
          },
          { message: 'o caso precisa usar LONG_WORD ou LONG_PHRASE' },
        )
        .toBe(true)

      expect(await medirSobras(page)).toEqual([])
      await page.evaluate(() => (document.documentElement.dataset.blBrand = 'feira'))
      expect(await medirSobras(page), 'na marca fictícia').toEqual([])

      for (const curto of await page.locator('[data-one-line]').all()) {
        const linhas = await curto.evaluate((el) => {
          const trecho = document.createRange()
          trecho.selectNodeContents(el)
          return new Set([...trecho.getClientRects()].map((r) => r.top)).size
        })
        expect(linhas, 'um texto curto não pode ser espremido').toBe(1)
      }
    })

    test(`${nome}: o toque responde e não deixa rastro`, async ({ page }) => {
      await abrir(page, nome)
      for (const controle of await controles(page).all()) {
        await controle.scrollIntoViewIfNeeded()
        await page.mouse.move(0, 0)
        const repouso = await aparencia(controle)

        // o navegador do celular deixa o :hover ligado depois do toque
        await controle.hover()
        expect(await controle.evaluate((el) => el.matches(':hover'))).toBe(true)
        expect(await aparencia(controle), 'o :hover vale no toque').toBe(repouso)

        await page.mouse.down()
        expect(await aparencia(controle), 'pressionar não muda nada').not.toBe(repouso)
        // solta fora do controle, para não acionar a ação
        await page.mouse.move(0, 0)
        await page.mouse.up()
      }
    })

    test(`${nome}: todo controle tem 44px ou mais para o dedo`, async ({ page }) => {
      for (const marca of [undefined, 'feira']) {
        await abrir(page, nome, marca)
        // cartão clicável e link solto no texto ficam de fora: o alvo é o conteúdo
        const alvos = page.locator(
          ':is(.bl-button, .bl-tabs-tab, .bl-accordion-trigger, .bl-switch, .bl-field-control, ' +
            '.bl-checkbox, .bl-toggle-group-item, .bl-select-trigger, .bl-combobox-control, ' +
            '.bl-number-field-control, .bl-number-field-step, .bl-chip, .bl-drawer-close, ' +
            '.bl-carousel-button, .bl-image-viewer-close, .bl-image-viewer-thumbnail, .bl-table-row-button, .bl-option-list-item, .bl-chat-input, [role="option"]):visible',
        )
        for (const alvo of await alvos.all()) {
          const { width, height } = (await alvo.boundingBox()) ?? { width: 0, height: 0 }
          const quem = `${await alvo.getAttribute('class')} na marca ${marca ?? 'padrão'}`
          expect(Math.round(height), `altura de ${quem}`).toBeGreaterThanOrEqual(44)
          expect(Math.round(width), `largura de ${quem}`).toBeGreaterThanOrEqual(44)
        }
      }
    })

    test(`${nome}: campo de texto não faz o iPhone ampliar a página`, async ({ page }) => {
      await abrir(page, nome)
      const campos = page.locator(
        ':is(input:not([type="checkbox"], [type="radio"], [aria-hidden="true"]), textarea, select):visible',
      )
      for (const campo of await campos.all()) {
        const letra = await campo.evaluate((el) => parseFloat(getComputedStyle(el).fontSize))
        expect(letra).toBeGreaterThanOrEqual(16)
      }
    })
  }

  test('Tabs: a lista rola por dentro, e o teclado chega à última aba', async ({ page }) => {
    await abrir(page, 'Tabs')
    const ultima = page.getByRole('tab').last()
    await expect(ultima).not.toBeInViewport()
    await page.getByRole('tab').first().press('End')
    await expect(ultima).toBeFocused()
    await expect(ultima).toBeInViewport()
  })
})

test('o site publicado não inclui as páginas de casos difíceis', async ({ request }) => {
  expect((await request.get('/casos/button/')).status()).toBe(404)
})

test('com mouse, passar o cursor e pressionar têm aparências diferentes', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  let conferidos = 0
  for (const nome of nomes) {
    await abrir(page, nome)
    for (const controle of await controles(page).all()) {
      await controle.hover()
      const cursor = await aparencia(controle)
      await page.mouse.down()
      expect(await aparencia(controle), `${nome}: pressionar é igual ao cursor`).not.toBe(cursor)
      await page.mouse.move(0, 0)
      await page.mouse.up()
      conferidos++
    }
  }
  expect(conferidos).toBeGreaterThan(15)
})
