// Browsertest: Vorher/Nachher-Regler der Galerie (Issue #18).
// Braucht eine laufende App und ein auffindbares Playwright (keine Projektabhängigkeit):
//   BASE_URL=http://localhost:3000 NODE_PATH=$(npm root -g) node --test tests/gallery-slider.test.cjs
const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const { chromium } = require('playwright')

const BASE_URL = process.env.BASE_URL ?? 'http://localhost:3000'
const TITLES = ['Garten komplett', 'Pflaster gereinigt', 'Rollrasen verlegt', 'Beet freigeräumt']
const DESKTOP = { viewport: { width: 1280, height: 900 } }
const PHONE = { viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true }
const MIN_CONTRAST = 4.5

let browser

before(async () => {
  browser = await chromium.launch()
})

after(async () => {
  await browser?.close()
})

/** Wartet, bis das weiche Scrollen zum Sprungziel beendet ist. */
function scrollSettled(page) {
  return page.evaluate(() => new Promise((resolve) => {
    const quietFrames = 30
    let last = -1
    let quiet = 0
    const check = () => {
      quiet = scrollY > 0 && scrollY === last ? quiet + 1 : 0
      last = scrollY
      if (quiet >= quietFrames) resolve()
      else requestAnimationFrame(check)
    }
    check()
  }))
}

/** Öffnet die Startseite und wartet, bis die Kacheln bedienbar sind. */
async function withPage(options, run) {
  const context = await browser.newContext(options)
  try {
    const page = await context.newPage()
    // Externe Dienste sind für den Test unnötig und bremsen ihn nur.
    await context.route(url => url.hostname !== new URL(BASE_URL).hostname, route => route.abort())
    // Mit Sprungziel startet die Seite ohne Logo-Intro, das sonst das Scrollen übernimmt.
    await page.goto(`${BASE_URL}/#galerie`, { waitUntil: 'load' })
    await page.waitForFunction(() => window.useNuxtApp?.().isHydrating === false)
    await scrollSettled(page)
    await run(page, context)
  } finally {
    await context.close()
  }
}

const tileAt = (page, index) => page.locator('[data-gallery-item]').nth(index)

/** Reglerstellung in Prozent, abgelesen an der weißen Linie. */
function position(tile) {
  return tile.evaluate((element) => {
    const line = element.querySelector('.cursor-ew-resize')
    return (line.getBoundingClientRect().left - element.getBoundingClientRect().left) / element.clientWidth * 100
  })
}

async function assertPosition(tile, expected, message, tolerance = 1) {
  await tile.page().waitForTimeout(100)
  const actual = await position(tile)
  assert.ok(Math.abs(actual - expected) <= tolerance, `${message}: ${actual.toFixed(1)} statt ${expected}`)
}

async function centred(tile) {
  await tile.evaluate(element => element.scrollIntoView({ block: 'center', behavior: 'instant' }))
  await tile.page().waitForTimeout(200)
  return tile.boundingBox()
}

test('alle vier Regler sind per Tab erreichbar, benannt und sichtbar fokussiert', () => withPage(DESKTOP, async (page) => {
  const reached = []
  for (let i = 0; i < 80 && reached.length < TITLES.length; i++) {
    await page.keyboard.press('Tab')
    const slider = await page.evaluate(() => {
      const element = document.activeElement
      const tile = element.closest('[data-gallery-item]')
      if (!tile) return null
      const style = getComputedStyle(tile)
      return {
        role: element.getAttribute('role'),
        name: element.getAttribute('aria-label'),
        now: element.getAttribute('aria-valuenow'),
        outline: style.outlineStyle === 'none' ? 0 : parseFloat(style.outlineWidth)
      }
    })
    if (slider) reached.push(slider)
  }
  assert.equal(reached.length, TITLES.length, 'Anzahl der erreichten Regler')
  reached.forEach((slider, index) => {
    assert.equal(slider.role, 'slider')
    assert.ok(slider.name.includes(TITLES[index]), slider.name)
    assert.equal(slider.now, '50')
    assert.ok(slider.outline >= 2, 'sichtbarer Fokus')
  })
}))

test('Pfeiltasten, Pos1 und Ende bewegen den Regler', () => withPage(DESKTOP, async (page) => {
  const tile = tileAt(page, 0)
  const slider = tile.getByRole('slider')
  await slider.focus({ timeout: 2000 })
  for (const [key, expected] of [
    ['ArrowRight', 55], ['ArrowLeft', 50], ['ArrowUp', 55], ['ArrowDown', 50],
    ['Home', 0], ['ArrowLeft', 0], ['End', 100], ['ArrowRight', 100]
  ]) {
    await page.keyboard.press(key)
    await assertPosition(tile, expected, key)
    assert.equal(await slider.getAttribute('aria-valuenow'), String(expected))
  }
}))

test('ein Klick ins Bild setzt den Regler, auch auf dem Titel', () => withPage(DESKTOP, async (page) => {
  const tile = tileAt(page, 1)
  const box = await centred(tile)
  for (const [x, y] of [[0.2, 0.3], [0.8, 0.6], [0.1, 0.96]]) {
    await page.mouse.click(box.x + box.width * x, box.y + box.height * y)
    await assertPosition(tile, x * 100, `Klick bei ${x * 100} %`)
  }
}))

test('Antippen am Handy setzt den Regler und beendet den Wischeffekt', () => withPage(PHONE, async (page) => {
  const tile = tileAt(page, 1)
  const box = await centred(tile)
  await page.touchscreen.tap(box.x + box.width * 0.75, box.y + box.height * 0.3)
  await assertPosition(tile, 75, 'Antippen')
  await page.evaluate(() => window.scrollBy({ top: 150, behavior: 'instant' }))
  await assertPosition(tile, 75, 'nach dem Scrollen')
}))

for (const [offset, steps] of [[0, 1], [0, 20], [120, 2], [120, 20], [250, 5]]) {
  test(`Maus: ${offset} px unter dem Griff ziehen, ${steps} Schritte`, () => withPage(DESKTOP, async (page) => {
    const tile = tileAt(page, 0)
    const box = await centred(tile)
    const x = box.x + box.width / 2 + 1
    const y = box.y + box.height / 2 + offset
    await page.mouse.move(x, y)
    await page.mouse.down()
    await page.mouse.move(x + 150, y, { steps })
    const expected = (box.width / 2 + 151) / box.width * 100
    await assertPosition(tile, expected, 'beim Ziehen')
    await page.mouse.up()
    await page.mouse.move(x - 100, y, { steps: 5 })
    await assertPosition(tile, expected, 'nach dem Loslassen')
  }))
}

/** Sendet echte Berührungen; ohne Koordinaten wird der Finger abgehoben bzw. abgebrochen. */
async function touchInput(page, context) {
  const client = await context.newCDPSession(page)
  return (type, x, y) => client.send('Input.dispatchTouchEvent', {
    type,
    touchPoints: x === undefined ? [] : [{ x, y }]
  })
}

async function swipe(page, touch, x, fromY, distance) {
  const steps = 10
  await touch('touchStart', x, fromY)
  for (let i = 1; i <= steps; i++) {
    await touch('touchMove', x, fromY + distance * i / steps)
    await page.waitForTimeout(16)
  }
  await touch('touchEnd')
  await page.waitForTimeout(300)
}

test('Berührung: Ziehen folgt dem Finger, ein Abbruch beendet es', () => withPage(PHONE, async (page, context) => {
  const tile = tileAt(page, 2)
  const box = await centred(tile)
  const touch = await touchInput(page, context)
  const y = box.y + box.height / 2
  const start = box.x + box.width * await position(tile) / 100
  const target = box.x + box.width * 0.3
  await touch('touchStart', start, y)
  await touch('touchMove', (start + target) / 2, y)
  await touch('touchMove', target, y)
  await assertPosition(tile, 30, 'beim Ziehen')

  await touch('touchCancel')
  await swipe(page, touch, box.x + box.width * 0.8, y + 60, -160)
  await assertPosition(tile, 30, 'nach Abbruch und Scrollwisch')
}))

test('Handy: Wischeffekt und senkrechtes Scrollen über den Bildern bleiben', () => withPage(PHONE, async (page, context) => {
  const tile = tileAt(page, 1)
  const box = await centred(tile)
  const before = { scroll: await page.evaluate(() => scrollY), position: await position(tile) }
  const touch = await touchInput(page, context)
  await swipe(page, touch, box.x + box.width * 0.75, box.y + box.height * 0.4, 200)
  assert.ok(await page.evaluate(() => scrollY) < before.scroll - 100, 'Seite scrollt')
  assert.ok(await position(tile) > before.position + 10, 'Regler folgt dem Scrollen')
}))

/** Kleinster Kontrast zwischen Text und den Pixeln, die tatsächlich hinter ihm liegen. */
async function minContrast(page, paragraph) {
  const { color, rect } = await paragraph.evaluate((element) => {
    const range = document.createRange()
    range.selectNodeContents(element)
    const { x, y, width, height } = range.getBoundingClientRect()
    const color = getComputedStyle(element).color
    element.style.color = 'transparent'
    return { color, rect: { x, y, width, height } }
  })
  const png = (await page.screenshot({ clip: rect })).toString('base64')
  await paragraph.evaluate(element => element.style.removeProperty('color'))
  return page.evaluate(async ({ png, color }) => {
    const image = new Image()
    image.src = `data:image/png;base64,${png}`
    await image.decode()
    const pixels = (width, height, draw) => {
      const canvas = Object.assign(document.createElement('canvas'), { width, height })
      const context = canvas.getContext('2d')
      draw(context)
      return context.getImageData(0, 0, width, height).data
    }
    const [r, g, b, a] = pixels(1, 1, (context) => {
      context.fillStyle = color
      context.fillRect(0, 0, 1, 1)
    })
    const luminance = (rgb) => {
      const [red, green, blue] = rgb.map(value => value / 255)
        .map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)
      return 0.2126 * red + 0.7152 * green + 0.0722 * blue
    }
    const back = pixels(image.width, image.height, context => context.drawImage(image, 0, 0))
    let min = Infinity
    for (let i = 0; i < back.length; i += 4) {
      const behind = [back[i], back[i + 1], back[i + 2]]
      const text = [r, g, b].map((value, channel) => value * a / 255 + behind[channel] * (1 - a / 255))
      const [dark, light] = [luminance(behind), luminance(text)].sort((x, y) => x - y)
      min = Math.min(min, (light + 0.05) / (dark + 0.05))
    }
    return min
  }, { png, color })
}

for (const { viewport } of [PHONE, DESKTOP]) {
  for (const colorScheme of ['light', 'dark']) {
    test(`Titel ${viewport.width} px, ${colorScheme}: Kontrast mindestens ${MIN_CONTRAST} bei jeder Reglerstellung`, () =>
      withPage({ viewport, colorScheme, reducedMotion: 'reduce' }, async (page) => {
        const tooLow = []
        for (const [index, title] of TITLES.entries()) {
          const tile = tileAt(page, index)
          await centred(tile)
          await tile.evaluate(element => Promise.all([...element.querySelectorAll('img')].map(img => img.decode())))
          for (const percent of [0, 10, 25, 50, 100]) {
            await tile.evaluate((element, percent) => {
              element.querySelector('.cursor-ew-resize').style.left = `${percent}%`
              element.querySelector('[style*="clip-path"]').style.clipPath = `inset(0 ${100 - percent}% 0 0)`
            }, percent)
            for (const paragraph of await tile.locator('p').all()) {
              const contrast = await minContrast(page, paragraph)
              if (contrast < MIN_CONTRAST) tooLow.push(`${title} bei ${percent} %: ${contrast.toFixed(2)}`)
            }
          }
        }
        assert.deepEqual(tooLow, [])
      }))
  }
}
