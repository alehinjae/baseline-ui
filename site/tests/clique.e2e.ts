// O clique das peças que encolhem (Spec 0024, ADR 0037).
import { expect, test, type Locator, type Page } from '@playwright/test'
import { ativarExemplos } from './apoio'

const tamanho = (el: Locator) =>
  el.evaluate((e) => {
    const { width, height } = e.getBoundingClientRect()
    return { largura: width, altura: height }
  })

/** Aperta, mede quanto a peça encolheu e solta fora dela, sem acionar. */
async function apertar(page: Page, el: Locator, alvo = el) {
  await el.scrollIntoViewIfNeeded()
  const parada = await tamanho(el)
  await alvo.hover()
  await page.mouse.down()
  // espera a transição acabar: duas medidas seguidas iguais
  let antes = NaN
  await expect
    .poll(async () => {
      const { largura } = await tamanho(el)
      const parou = largura === antes && largura < parada.largura
      antes = largura
      return parou
    })
    .toBe(true)
  const apertada = await tamanho(el)
  await page.mouse.move(0, 0)
  await page.mouse.up()
  await expect.poll(() => tamanho(el)).toEqual(parada)
  return {
    altura: parada.altura - apertada.altura,
    largura: parada.largura - apertada.largura,
  }
}

for (const largura of ['auto', '100%'])
  test(`o botão recua em pixels, e não em porcentagem (largura ${largura})`, async ({ page }) => {
    await page.goto('/componentes/button/')
    await ativarExemplos(page)
    const botao = page.locator('.demo-previa .bl-button:not([data-disabled])').first()
    await botao.evaluate((e, l) => (e.style.width = l), largura)
    const recuo = await apertar(page, botao)
    expect(recuo.altura).toBeGreaterThan(0)
    expect(recuo.altura).toBeLessThanOrEqual(2)
    expect(recuo.largura).toBeLessThanOrEqual(6)
  })

test('a aba e a caixa do Checkbox recuam do mesmo jeito', async ({ page }) => {
  await page.goto('/componentes/tabs/')
  await ativarExemplos(page)
  const aba = await apertar(page, page.locator('.demo-previa .bl-tabs-tab').first())
  expect(aba.altura).toBeLessThanOrEqual(2)
  await page.goto('/componentes/checkbox/')
  await ativarExemplos(page)
  const campo = page.locator('.demo-previa .bl-checkbox:not(:has([data-disabled]))').first()
  const caixa = await apertar(page, campo.locator('.bl-checkbox-box'), campo)
  expect(caixa.altura).toBeLessThanOrEqual(2)
})
