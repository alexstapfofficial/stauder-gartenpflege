// Browsertest: reduzierte Bewegung und Farbe des Punktes im Hero.
// Braucht eine laufende App und ein auffindbares Playwright (keine Projektabhängigkeit):
//   BASE_URL=http://localhost:3000 NODE_PATH=$(npm root -g) node --test tests/reduced-motion.test.cjs
const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const { chromium } = require('playwright')

const BASE_URL = process.env.BASE_URL ?? 'http://localhost:3000'
const ANCHOR = '#leistungen'
const ARROW = 'Nach unten scrollen'
const DECORATIONS = '.blob, .botanical'
const DOT = 'span.w-2.h-2.rounded-full'
/** --color-accent-soft aus main.css */
const DOT_COLORS = { light: 'rgb(91, 122, 75)', dark: 'rgb(134, 173, 108)' }

let browser

before(async () => {
  browser = await chromium.launch()
})

after(async () => {
  await browser?.close()
})

async function openHome({ reducedMotion = 'reduce', colorScheme = 'light' } = {}) {
  const page = await browser.newPage({ reducedMotion, colorScheme, viewport: { width: 1280, height: 800 } })
  await page.goto(BASE_URL, { waitUntil: 'networkidle' })
  return page
}

/** Endlos laufende Animationen, je Element der Klassenname. */
function endlessAnimations(page) {
  return page.evaluate(() => document.getAnimations()
    .filter(animation => animation.effect.getTiming().iterations === Infinity)
    .map(animation => animation.effect.target.getAttribute('class')))
}

/** Klickt per Skript und liest die Scrollposition vor und direkt nach dem Klick sowie am Ende. */
async function jump(page, selector) {
  const immediate = await page.evaluate(async (target) => {
    const from = scrollY
    document.querySelector(target).click()
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    return { from, first: scrollY }
  }, selector)
  await page.waitForTimeout(1500)
  return { ...immediate, end: await page.evaluate(() => scrollY) }
}

test('reduziert: keine endlose Animation, Dekoration bleibt sichtbar und gedreht', async () => {
  const page = await openHome()
  assert.deepEqual(await endlessAnimations(page), [])
  const decorations = await page.locator(DECORATIONS).evaluateAll(elements => elements.map((el) => {
    const style = getComputedStyle(el)
    return {
      name: el.className,
      opacity: Number(style.opacity),
      width: el.offsetWidth,
      rotation: style.getPropertyValue('--rot').trim(),
      transform: style.transform
    }
  }))
  assert.ok(decorations.length > 0)
  for (const { name, opacity, width, rotation, transform } of decorations) {
    assert.ok(opacity > 0 && width > 0, `${name} ist unsichtbar`)
    if (rotation && !rotation.startsWith('0')) assert.notEqual(transform, 'none', `${name} steht ungedreht`)
  }
  await page.close()
})

test('reduziert: Sprung zum Abschnitt erfolgt sofort', async () => {
  const page = await openHome()
  const { from, first, end } = await jump(page, `a[href$="${ANCHOR}"]`)
  assert.ok(end > from, 'kein Sprung')
  assert.equal(first, end)
  await page.close()
})

test('Einstellung wird während des Intros umgeschaltet: Pfeil steht still und springt sofort', async () => {
  const page = await openHome({ reducedMotion: 'no-preference' })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  assert.deepEqual(await endlessAnimations(page), [])
  const { from, first } = await jump(page, `[aria-label="${ARROW}"]`)
  assert.ok(first - from > 400, `nach dem Klick erst ${first - from}px gescrollt`)
  await page.close()
})

test('ohne Einstellung: Animationen laufen, Sprünge scrollen weich', async () => {
  const page = await openHome({ reducedMotion: 'no-preference' })
  const running = (await endlessAnimations(page)).join('\n')
  for (const part of ['blob', 'sway', 'animate-pulse', 'arrow-icon']) {
    assert.ok(running.includes(part), `${part} läuft nicht`)
  }
  // Das Intro fällt nach dem Durchscrollen weg und ändert die Endposition,
  // deshalb zählt nur, dass der Weg über Zwischenschritte führt. Ein sofortiger
  // Sprung kennt nur Start und Ziel; mehr zu verlangen, hinge an der Bildrate.
  const steps = await page.evaluate(async (target) => {
    const positions = new Set([scrollY])
    addEventListener('scroll', () => positions.add(scrollY))
    document.querySelector(target).click()
    await new Promise(resolve => setTimeout(resolve, 1500))
    return positions.size
  }, `[aria-label="${ARROW}"]`)
  assert.ok(steps > 2, `springt statt zu scrollen (${steps} Positionen)`)
  await page.close()
})

for (const [colorScheme, color] of Object.entries(DOT_COLORS)) {
  test(`${colorScheme}: Punkt im Hero nutzt accent-soft`, async () => {
    const page = await openHome({ colorScheme })
    const dot = page.locator(DOT).first()
    assert.equal(await dot.evaluate(el => getComputedStyle(el).backgroundColor), color)
    await page.close()
  })
}
