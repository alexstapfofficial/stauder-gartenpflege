// Browsertest: Farbe der kursiven Schlagwörter in den Überschriften der Startseite.
// Braucht eine laufende App und ein auffindbares Playwright (keine Projektabhängigkeit):
//   BASE_URL=http://localhost:3000 NODE_PATH=$(npm root -g) node --test tests/dark-emphasis.test.cjs
const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const { chromium } = require('playwright')

const BASE_URL = process.env.BASE_URL ?? 'http://localhost:3000'
const KEYWORDS = ['Meine Leidenschaft.', 'Garten', 'Fabian.', 'Vorher & Nachher.', 'Spessart']
const CONTACT_KEYWORD = 'quatschen'

let browser

before(async () => {
  browser = await chromium.launch()
})

after(async () => {
  await browser?.close()
})

/** Liefert Textfarbe je Schlagwort sowie die aufgelösten Farb-Tokens. */
async function readColors(colorScheme) {
  const page = await browser.newPage({ colorScheme })
  await page.goto(BASE_URL, { waitUntil: 'networkidle' })
  const result = await page.evaluate(() => {
    const resolveToken = (token) => {
      const probe = document.createElement('span')
      probe.style.color = `var(${token})`
      document.body.append(probe)
      const color = getComputedStyle(probe).color
      probe.remove()
      return color
    }
    const emphasized = [...document.querySelectorAll('.display em')]
    return {
      isDark: document.documentElement.classList.contains('dark'),
      sun: resolveToken('--color-sun'),
      accent: resolveToken('--color-accent'),
      words: Object.fromEntries(emphasized.map(em => [em.textContent.trim(), getComputedStyle(em).color]))
    }
  })
  await page.close()
  return result
}

for (const [colorScheme, token] of [['dark', 'sun'], ['light', 'accent']]) {
  test(`${colorScheme}: Schlagwörter in Überschriften nutzen --color-${token}`, async () => {
    const colors = await readColors(colorScheme)
    assert.equal(colors.isDark, colorScheme === 'dark')
    const expected = Object.fromEntries(KEYWORDS.map(word => [word, colors[token]]))
    expected[CONTACT_KEYWORD] = colors.sun
    assert.deepEqual(colors.words, expected)
  })
}
