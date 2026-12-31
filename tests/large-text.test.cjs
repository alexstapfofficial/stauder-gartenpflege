// Browsertest: Texte bleiben bei vergrößerter Grundschrift vollständig lesbar,
// und die Rechtstexte haben höchstens 75 Zeichen je Zeile (#21).
// Braucht eine laufende App und ein auffindbares Playwright (keine Projektabhängigkeit):
//   BASE_URL=http://localhost:3000 NODE_PATH=$(npm root -g) node --test tests/large-text.test.cjs
const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const { chromium } = require('playwright')

const BASE_URL = process.env.BASE_URL ?? 'http://localhost:3000'
const LEGAL_PATHS = ['/impressum', '/datenschutz']
const PATHS = ['/', ...LEGAL_PATHS]
const FONT_SCALES = [100, 150, 175, 200]
const MOBILE = { width: 375, height: 800 }
const DESKTOP = { width: 1280, height: 800 }
const MAX_CHARS_PER_LINE = 75

let browser

before(async () => {
  browser = await chromium.launch()
})

after(async () => {
  await browser?.close()
})

/** Öffnet eine Seite mit der gewünschten Grundschrift (in Prozent). */
async function openPage(path, viewport, fontScale = 100) {
  const page = await browser.newPage({ viewport, reducedMotion: 'reduce' })
  await page.goto(BASE_URL + path, { waitUntil: 'networkidle' })
  await page.evaluate(async (scale) => {
    document.documentElement.style.fontSize = `${scale}%`
    await document.fonts.ready
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  }, fontScale)
  return page
}

/** Texte, die über den Bildschirm oder einen abschneidenden Elternblock hinausragen. */
function findClippedTexts() {
  const TOLERANCE = 1
  const clipped = []
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) {
    const node = walker.currentNode
    const parent = node.parentElement
    if (!node.textContent.trim() || parent.closest('script, style, noscript, .sr-only')) continue
    if (!parent.checkVisibility({ visibilityProperty: true })) continue

    let left = 0
    let right = document.documentElement.clientWidth
    for (let el = parent; el; el = el.parentElement) {
      if (getComputedStyle(el).overflowX === 'visible') continue
      const box = el.getBoundingClientRect()
      left = Math.max(left, box.left)
      right = Math.min(right, box.right)
    }

    const range = document.createRange()
    range.selectNodeContents(node)
    const rects = [...range.getClientRects()].filter(rect => rect.width > 1)
    if (rects.some(rect => rect.left < left - TOLERANCE || rect.right > right + TOLERANCE)) {
      clipped.push(`${node.textContent.trim().slice(0, 40)} (bis ${Math.round(Math.max(...rects.map(r => r.right)))} von ${Math.round(right)} px)`)
    }
  }
  return clipped
}

/** Zeichen je dargestellter Zeile in Absätzen und Listenpunkten der Rechtstexte. */
function measureLines() {
  return [...document.querySelectorAll('.legal-prose :is(p, li)')].flatMap((block) => {
    const lines = []
    let lineBottom = -Infinity
    const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT)
    const range = document.createRange()
    while (walker.nextNode()) {
      const node = walker.currentNode
      for (let i = 0; i < node.length; i++) {
        range.setStart(node, i)
        range.setEnd(node, i + 1)
        const rect = range.getBoundingClientRect()
        if (!rect.width) continue
        const middle = (rect.top + rect.bottom) / 2
        if (middle > lineBottom) {
          lines.push('')
          lineBottom = rect.bottom
        }
        lines[lines.length - 1] += node.data[i]
      }
    }
    return lines.map(line => line.trim())
  })
}

for (const path of PATHS) {
  for (const scale of FONT_SCALES) {
    test(`${path} bei ${scale} % Schrift: kein Text abgeschnitten, kein seitliches Scrollen`, async () => {
      const page = await openPage(path, MOBILE, scale)
      const clipped = await page.evaluate(findClippedTexts)
      const width = await page.evaluate(() => document.documentElement.scrollWidth)
      await page.close()
      assert.deepEqual(clipped, [])
      assert.ok(width <= MOBILE.width, `Seite ist ${width} px breit`)
    })
  }
}

test('Lange Überschriften werden mit Silbentrennung umbrochen', async () => {
  const page = await openPage('/datenschutz', MOBILE, 200)
  const hyphens = await page.evaluate(() => getComputedStyle(document.querySelector('h1')).hyphens)
  await page.close()
  assert.equal(hyphens, 'auto')
})

for (const path of LEGAL_PATHS) {
  test(`${path}: höchstens ${MAX_CHARS_PER_LINE} Zeichen je Zeile bei ${DESKTOP.width} px`, async () => {
    const page = await openPage(path, DESKTOP)
    const lines = await page.evaluate(measureLines)
    await page.close()
    assert.ok(lines.length > 0)
    assert.deepEqual(lines.filter(line => line.length > MAX_CHARS_PER_LINE), [])
  })
}
