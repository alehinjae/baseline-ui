import { expect, type Page } from '@playwright/test'
import { readFileSync } from 'node:fs'

export const manifest = JSON.parse(
  readFileSync(new URL('../../baseline.manifest.json', import.meta.url), 'utf8'),
) as {
  version: string
  components: Record<string, { page?: boolean; usage: { examples: { file: string }[] } }>
}

export const nomes = Object.keys(manifest.components)

/** Exemplos que ocupam a página inteira: têm endereço próprio em /telas/. */
export const telas = Object.values(manifest.components)
  .filter(({ page }) => page)
  .flatMap(({ usage }) => usage.examples)
  .map(({ file }) => `/telas/${file.replace(/^examples\/|\.tsx$/g, '').toLowerCase()}/`)

/** Exemplos só ganham vida quando aparecem: percorre a página até o fim. */
export async function ativarExemplos(page: Page) {
  for (const ilha of await page.locator('astro-island').all()) {
    // a primeira peça pode ser um <style> do Base UI, que não aparece na tela
    await ilha.locator('> :not(style, script, template)').first().scrollIntoViewIfNeeded()
    await expect(ilha).not.toHaveAttribute('ssr')
  }
}
