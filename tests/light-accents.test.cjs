// Browsertest: Farbflächen und Goldakzente der Startseite im Hellmodus.
// Braucht eine laufende App und ein auffindbares Playwright (keine Projektabhängigkeit):
//   BASE_URL=http://localhost:3000 NODE_PATH=$(npm root -g) node --test tests/light-accents.test.cjs
const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const { chromium } = require('playwright')

const BASE_URL = process.env.BASE_URL ?? 'http://localhost:3000'
/** Primärgrün des Hellmodus, zugleich die Leistungskarte im Dunkelmodus. */
const GREEN = 'rgb(43, 56, 46)'
const GREEN_SURFACES = ['#ablauf .bg-band', '#kontakt', 'header .bg-accent']
const GOLD = 'rgb(212, 169, 74)'
const CONTACT_KEYWORD = 'quatschen'
/** WCAG AA für kleine Schrift. */
const MIN_TEXT_CONTRAST = 4.5

let browser

before(async () => {
  browser = await chromium.launch()
})

after(async () => {
  await browser?.close()
})

/** Liefert die für die Akzente relevanten, berechneten Stile einer Seite. */
async function readStyles(colorScheme, path = '/') {
  const page = await browser.newPage({ colorScheme })
  await page.goto(new URL(path, BASE_URL).href, { waitUntil: 'networkidle' })
  const result = await page.evaluate((selectors) => {
    const probe = document.createElement('span')
    probe.style.color = 'var(--ui-primary)'
    document.body.append(probe)
    const uiPrimary = getComputedStyle(probe).color
    probe.remove()
    const grid = document.querySelector('.services-grid')
    const small = grid ? [...grid.querySelectorAll('span, p')] : []
    return {
      uiPrimary,
      surfaces: selectors.map((selector) => {
        const el = document.querySelector(selector)
        return { selector, color: el && getComputedStyle(el).backgroundColor }
      }),
      card: grid && getComputedStyle(grid.parentElement).backgroundColor,
      cardText: small.map(el => ({ text: el.textContent.trim(), color: getComputedStyle(el).color })),
      words: [...document.querySelectorAll('.display em')].map((em) => {
        const style = getComputedStyle(em)
        return { text: em.textContent.trim(), line: style.textDecorationLine, color: style.textDecorationColor }
      }),
      labels: [...document.querySelectorAll('.eyebrow:not(.eyebrow-sun)')].map(el => ({
        text: el.textContent.trim(),
        color: getComputedStyle(el).color,
        line: getComputedStyle(el, '::before').backgroundColor
      }))
    }
  }, GREEN_SURFACES)
  await page.close()
  return result
}

function luminance(rgb) {
  const [r, g, b] = rgb.match(/[\d.]+/g).slice(0, 3).map((value) => {
    const channel = value / 255
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a, b) {
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y)
  return (light + 0.05) / (dark + 0.05)
}

test('light: Leistungskarte ist dunkelgrün, kleine Texte darauf sind lesbar', async () => {
  const { card, cardText } = await readStyles('light')
  assert.equal(card, GREEN)
  assert.ok(cardText.length > 0)
  for (const { text, color } of cardText) {
    assert.ok(contrast(color, card) >= MIN_TEXT_CONTRAST, `${text}: ${color} auf ${card}`)
  }
})

test('light: Ablauf, Footer, Buttons und Nuxt-UI-Primärfarbe nutzen dasselbe Grün', async () => {
  const { surfaces, uiPrimary } = await readStyles('light', '/')
  for (const { selector, color } of surfaces) {
    assert.equal(color, GREEN, selector)
  }
  assert.equal(uiPrimary, GREEN)
})

test('light: Schlagwörter auf hellem Grund sind golden unterstrichen, „quatschen“ nicht', async () => {
  const { words } = await readStyles('light')
  assert.equal(words.length, 6)
  for (const { text, line, color } of words) {
    if (text === CONTACT_KEYWORD) {
      assert.equal(line, 'none', text)
    } else {
      assert.deepEqual({ line, color }, { line: 'underline', color: GOLD }, text)
    }
  }
})

test('light: Linien vor den Abschnittslabels sind golden, die Labels bleiben grün', async () => {
  const { labels } = await readStyles('light')
  assert.equal(labels.length, 5)
  for (const { text, color, line } of labels) {
    assert.deepEqual({ color, line }, { color: GREEN, line: GOLD }, text)
  }
})

test('dark: Karte, Schlagwörter und Labels bleiben unverändert', async () => {
  const { card, words, labels } = await readStyles('dark')
  assert.equal(card, GREEN)
  assert.ok(words.every(({ line }) => line === 'none'))
  assert.ok(labels.every(({ color, line }) => color === line))
})

test('light: Rechtsseiten bekommen keine goldene Linie', async () => {
  const { labels } = await readStyles('light', '/impressum')
  assert.equal(labels.length, 1)
  assert.equal(labels[0].line, GREEN)
})
