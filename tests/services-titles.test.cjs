// Browsertest: Farbe der Teilüberschriften in der Leistungssektion der Startseite.
// Braucht eine laufende App und ein auffindbares Playwright (keine Projektabhängigkeit):
//   BASE_URL=http://localhost:3000 NODE_PATH=$(npm root -g) node --test tests/services-titles.test.cjs
const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const { chromium } = require('playwright')

const BASE_URL = process.env.BASE_URL ?? 'http://localhost:3000'
const TITLES = ['Rasenpflege', 'Anpflanzen', 'Rückschnitt', 'Beetpflege', 'Unkraut raus', 'Laub & Herbst']

let browser

before(async () => {
  browser = await chromium.launch()
})

after(async () => {
  await browser?.close()
})

/** Liefert Textfarbe je Teilüberschrift sowie die aufgelösten Farb-Tokens. */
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
    const titles = [...document.querySelectorAll('#leistungen h3')]
    return {
      isDark: document.documentElement.classList.contains('dark'),
      sun: resolveToken('--color-sun'),
      ink: resolveToken('--color-ink'),
      titles: Object.fromEntries(titles.map(h3 => [h3.textContent.trim(), getComputedStyle(h3).color]))
    }
  })
  await page.close()
  return result
}

for (const [colorScheme, token] of [['dark', 'sun'], ['light', 'ink']]) {
  test(`${colorScheme}: Teilüberschriften der Leistungen nutzen --color-${token}`, async () => {
    const colors = await readColors(colorScheme)
    assert.equal(colors.isDark, colorScheme === 'dark')
    assert.deepEqual(colors.titles, Object.fromEntries(TITLES.map(title => [title, colors[token]])))
  })
}
