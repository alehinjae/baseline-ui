import { expect, type Page } from '@playwright/test'
import { readFileSync } from 'node:fs'

export const manifest = JSON.parse(
  readFileSync(new URL('../../baseline.manifest.json', import.meta.url), 'utf8'),
) as { version: string; components: Record<string, { usage: { examples: unknown[] } }> }

export const nomes = Object.keys(manifest.components)

/** Exemplos só ganham vida quando aparecem: percorre a página até o fim. */
export async function ativarExemplos(page: Page) {
  for (const ilha of await page.locator('astro-island').all()) {
    await ilha.locator('> *').first().scrollIntoViewIfNeeded()
    await expect(ilha).not.toHaveAttribute('ssr')
  }
}
