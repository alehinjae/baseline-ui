// Garantias de docs/guarantees.json que só um navegador real consegue medir.
import { expect, test } from '@playwright/test'
import { ativarExemplos, nomes } from './apoio'

test('foco visível: todo controle dos exemplos mostra um contorno pelo teclado', async ({
  page,
}) => {
  const semContorno: string[] = []
  let conferidos = 0

  for (const nome of nomes) {
    await page.goto(`/componentes/${nome.toLowerCase()}/`)
    await ativarExemplos(page)
    const controles = page.locator(
      '.demo-previa :is(a[href], button, input, textarea, [tabindex="0"]):not([aria-hidden="true"]):visible:enabled',
    )
    for (const controle of await controles.all()) {
      // uma tecla antes do foco: é o que faz o navegador usar :focus-visible
      await page.keyboard.press('Shift')
      await controle.focus()
      const contorno = await controle.evaluate((el) => {
        // com sinal, unidade ou botão dentro do campo, quem mostra o foco é a moldura;
        // no botão de uma linha de tabela, é a linha
        const moldura = el.matches('input')
          ? '[role="group"][class*="bl-"], .bl-chat-field'
          : el.matches('.bl-table-row-button') && '.bl-table-row'
        const quem = (moldura && el.closest(moldura)) || el
        const { outlineStyle, outlineWidth } = getComputedStyle(quem)
        return el.matches(':focus-visible') && outlineStyle !== 'none' && parseFloat(outlineWidth)
      })
      conferidos++
      if (!contorno) semContorno.push(`${nome}: ${await controle.innerText()}`)
    }
  }

  expect(semContorno).toEqual([])
  expect(conferidos).toBeGreaterThan(15)
})

test('menos movimento: nada se move quando a pessoa pede', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const nome of nomes) {
    await page.goto(`/componentes/${nome.toLowerCase()}/`)
    await ativarExemplos(page)
    const emMovimento = await page.evaluate(() =>
      [...document.querySelectorAll('[class*="bl-"]')].flatMap((el) =>
        [undefined, '::before', '::after'].flatMap((parte) => {
          const estilo = getComputedStyle(el, parte)
          const anima =
            estilo.animationName !== 'none' && parseFloat(estilo.animationDuration) > 0.01
          const transita = estilo.transitionDuration.split(',').some((d) => parseFloat(d) > 0.01)
          return anima || transita ? [`${el.className}${parte ?? ''}`] : []
        }),
      ),
    )
    expect(emMovimento, nome).toEqual([])
  }
})

test('sem esse pedido, o movimento existe', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/componentes/button/')
  const duracao = await page
    .locator('.demo-previa .bl-button')
    .first()
    .evaluate((el) => parseFloat(getComputedStyle(el).transitionDuration))
  expect(duracao).toBeGreaterThan(0.05)
})

test('área de toque: o Switch responde em 44x44px', async ({ page }) => {
  await page.goto('/componentes/switch/')
  await ativarExemplos(page)
  const alvo = page.locator('.demo-previa').getByRole('switch').first()
  await alvo.scrollIntoViewIfNeeded()
  const caixa = await alvo.boundingBox()
  if (!caixa) throw new Error('Switch fora da tela')
  expect(caixa.width).toBeGreaterThanOrEqual(44)
  expect(caixa.height).toBeGreaterThanOrEqual(44)

  // medir a caixa não basta: um vizinho por cima roubaria o toque nos cantos
  const meio = { x: caixa.x + caixa.width / 2, y: caixa.y + caixa.height / 2 }
  for (const [dx, dy] of [
    [-21, -21],
    [21, -21],
    [-21, 21],
    [21, 21],
  ]) {
    const antes = await alvo.getAttribute('aria-checked')
    await page.mouse.click(meio.x + dx, meio.y + dy)
    await expect(alvo).not.toHaveAttribute('aria-checked', antes ?? '')
  }
})
