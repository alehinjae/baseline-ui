// A rolagem do Carousel e do ImageViewer, medida em navegador de verdade (ADR 0024).
import { expect, test, type Locator, type Page } from '@playwright/test'

const CASOS = 'http://localhost:4392/casos'
const abrir = async (page: Page, nome: string) => {
  await page.goto(`${CASOS}/${nome}/`)
  await expect(page.locator('astro-island')).not.toHaveAttribute('ssr')
}
/** qual item está encostado no começo da área que rola */
const noComeco = (carrossel: Locator) =>
  carrossel.locator('.bl-carousel-viewport').evaluate((area) => {
    const inicio = area.getBoundingClientRect().left
    return [...area.children].findIndex(
      (item) => Math.abs(item.getBoundingClientRect().left - inicio) < 2,
    )
  })

for (const reducedMotion of ['no-preference', 'reduce'] as const) {
  test.describe(`movimento: ${reducedMotion}`, () => {
    test.use({ contextOptions: { reducedMotion } })

    test('Carousel: começa no item pedido, anda pelos botões e para no fim', async ({ page }) => {
      await abrir(page, 'carousel')
      const um = page.getByRole('group', { name: 'Avaliações' })
      await expect.poll(() => noComeco(um)).toBe(1)
      await um.getByRole('button', { name: 'Próximo' }).click()
      await expect.poll(() => noComeco(um)).toBe(2)
      await expect(um.getByRole('status')).toHaveText('3 de 3')
      await um.getByRole('button', { name: 'Próximo' }).press('ArrowLeft')
      await um.getByRole('button', { name: 'Próximo' }).press('ArrowLeft')
      await expect.poll(() => noComeco(um)).toBe(0)
      await expect(um.getByRole('status')).toHaveText('1 de 3')
    })

    test('Carousel: o botão troca o item sem deslizar', async ({ page }) => {
      await abrir(page, 'carousel')
      const um = page.getByRole('group', { name: 'Avaliações' })
      await expect.poll(() => noComeco(um)).toBe(1)
      const { paradas, animados } = await um.evaluate(async (carrossel) => {
        const area = carrossel.querySelector('.bl-carousel-viewport')!
        const inicio = area.getBoundingClientRect().left
        const paradas = new Set<number>()
        carrossel.querySelector<HTMLElement>('[data-bl-direction="next"]')!.click()
        const animados = [...area.children].map((item) => item.getAnimations().length)
        const fim = performance.now() + 400
        while (performance.now() < fim) {
          // onde está, na tela, o item que chegou
          paradas.add(Math.round(area.children[2].getBoundingClientRect().left - inicio))
          await new Promise(requestAnimationFrame)
        }
        return { paradas: [...paradas], animados }
      })
      expect(paradas).toEqual([0])
      expect(animados).toEqual(reducedMotion === 'reduce' ? [0, 0, 0] : [0, 1, 1])
    })

    test('ImageViewer: setas, miniaturas e botões mostram a mesma imagem', async ({ page }) => {
      await abrir(page, 'imageviewer')
      const palco = page.locator('.bl-image-viewer-stage')
      const contagem = page.locator('.bl-carousel-status')
      await expect.poll(() => noComeco(palco)).toBe(2)
      // antes de o foco entrar na janela, a tecla iria para a página de trás
      await expect(page.getByRole('button', { name: 'Fechar' })).toBeFocused()
      await page.keyboard.press('ArrowRight')
      await expect.poll(() => noComeco(palco)).toBe(3)
      await page.getByRole('button', { name: 'Imagem 7 de 7' }).click()
      await expect.poll(() => noComeco(palco)).toBe(6)
      await expect(contagem).toHaveText('7 de 7')
      await page.getByRole('button', { name: 'Imagem anterior' }).click()
      await expect.poll(() => noComeco(palco)).toBe(5)
      await expect(contagem).toHaveText('6 de 7')
      // espera a rolagem assentar: a posição não pode voltar sozinha
      await page.waitForTimeout(400)
      await expect(contagem).toHaveText('6 de 7')
    })
  })
}

test('Carousel: com a página ocupada, o passo não volta atrás', async ({ page }) => {
  await abrir(page, 'carousel')
  const um = page.getByRole('group', { name: 'Avaliações' })
  await expect.poll(() => noComeco(um)).toBe(1)
  const passos = await um.evaluateHandle((carrossel) => {
    const contagem = carrossel.querySelector('.bl-carousel-status')!
    const vistos: (string | null)[] = []
    new MutationObserver(() => vistos.push(contagem.textContent)).observe(contagem, {
      characterData: true,
      childList: true,
      subtree: true,
    })
    // uma rolagem acabou agora há pouco, vem o passo, e a página trava por um instante
    carrossel.querySelector('.bl-carousel-viewport')!.dispatchEvent(new Event('scroll'))
    carrossel.querySelector<HTMLElement>('[data-bl-direction="next"]')!.click()
    const fim = performance.now() + 300
    while (performance.now() < fim);
    return vistos
  })
  await expect.poll(() => noComeco(um)).toBe(2)
  await expect(um.getByRole('status')).toHaveText('3 de 3')
  expect(new Set(await passos.jsonValue())).toEqual(new Set(['3 de 3']))
})

test('Carousel: a faixa passa tudo o que estava à vista e chega ao fim', async ({ page }) => {
  // estreita, para os itens não caberem juntos em nenhum sistema
  await page.setViewportSize({ width: 320, height: 700 })
  await abrir(page, 'carousel')
  const faixa = page.getByRole('group', { name: 'Recentes' })
  const proximo = faixa.getByRole('button', { name: 'Próximo' })
  const contagem = faixa.getByRole('status')
  await expect(contagem).toHaveText('2 de 3')
  await expect(proximo).toHaveAttribute('aria-disabled', 'false')
  for (let i = 0; i < 3 && (await proximo.getAttribute('aria-disabled')) === 'false'; i++) {
    const antes = (await contagem.textContent()) ?? ''
    await proximo.click()
    await expect(contagem).not.toHaveText(antes)
  }
  await expect(proximo).toHaveAttribute('aria-disabled', 'true')
  await expect(contagem).toHaveText(/3 de 3$/)
})

test('Carousel: rolar com o dedo muda a contagem', async ({ browser }) => {
  const contexto = await browser.newContext({
    viewport: { width: 320, height: 700 },
    isMobile: true,
    hasTouch: true,
  })
  const page = await contexto.newPage()
  await abrir(page, 'carousel')
  const um = page.getByRole('group', { name: 'Avaliações' })
  await expect.poll(() => noComeco(um)).toBe(1)
  const caixa = (await um.boundingBox())!
  const cdp = await contexto.newCDPSession(page)
  await cdp.send('Input.synthesizeScrollGesture', {
    x: caixa.x + caixa.width / 2,
    y: caixa.y + 8,
    xDistance: -caixa.width * 0.7,
    speed: 1200,
  })
  await expect(um.getByRole('status')).toHaveText('3 de 3')
  await expect.poll(() => noComeco(um)).toBe(2)
  await contexto.close()
})

test('ImageViewer: a imagem cabe inteira, na tela larga e na estreita', async ({ page }) => {
  for (const tela of [
    { width: 1280, height: 720 },
    { width: 320, height: 640 },
  ]) {
    await page.setViewportSize(tela)
    await abrir(page, 'imageviewer')
    const palco = page.locator('.bl-image-viewer-stage')
    const imagem = palco.locator('.bl-carousel-slide:not([inert]) img[data-bl-state="ready"]')
    const dentro = (await imagem.boundingBox())!
    const fora = (await palco.boundingBox())!
    expect(dentro.height).toBeLessThanOrEqual(fora.height + 1)
    expect(dentro.width).toBeLessThanOrEqual(fora.width + 1)
    expect(dentro.width / dentro.height).toBeCloseTo(1.6, 1)
  }
})
