import { loadExample, loadManifest } from '../data.mjs'

// Retorna exatamente o que está no manifest pra esse componente — sem
// reformular nem inventar campo, pra não divergir da fonte de verdade
// que scripts/check-manifest.mjs já garante consistente com src/. A única
// adição é `code`: o conteúdo do arquivo que cada exemplo cita (ADR 0013).
export function getComponent(name) {
  const manifest = loadManifest()
  const component = manifest.components[name]
  if (!component) {
    const available = Object.keys(manifest.components).sort()
    const hint = manifest.notAvailable.find((n) => n.name.toLowerCase() === name.toLowerCase())
    throw new Error(
      `Componente "${name}" não existe.${hint ? ` ${hint.instead}` : ''} Disponíveis: ${available.join(', ')}`,
    )
  }
  const examples = component.usage.examples.map((e) => ({ ...e, code: loadExample(e.file) }))
  return { name, ...component, usage: { ...component.usage, examples } }
}
