import feiraJson from '../../../examples/theme/feira.theme.json'
import { compileTheme } from '../../../scripts/theme.mjs'
import primitives from '../../../tokens/primitives.json'
import dark from '../../../tokens/semantic.dark.json'
import light from '../../../tokens/semantic.light.json'

const feira = compileTheme(feiraJson, { primitives, light, dark }, { attribute: true })

/** O CSS da marca fictícia, que só vale com <html data-bl-brand="feira">. */
export const cssDaFeira: string = feira.css

/** Os tokens de cada marca, já com o que ela muda. */
export const marcas = [
  { id: 'padrao', primitives, light, dark },
  { id: 'feira', primitives: feira.primitives, light: feira.light, dark: feira.dark },
]
export type Marca = (typeof marcas)[number]
