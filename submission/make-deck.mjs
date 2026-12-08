import { chromium } from 'playwright-core'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { findBrowserExecutable } from '../tests/chrome.mjs'

const folder = dirname(fileURLToPath(import.meta.url))
const executablePath = findBrowserExecutable()
const browser = await chromium.launch({
  ...(executablePath ? { executablePath } : {}),
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
})

try {
  const page = await browser.newPage()
  await page.setViewportSize({ width: 1280, height: 720 })
  await page.emulateMedia({ media: 'print' })
  await page.goto(`file://${join(folder, 'pitch-deck.html')}`, { waitUntil: 'networkidle' })
  await page.pdf({
    path: join(folder, 'vanisetu-pitch-deck.pdf'),
    width: '1280px',
    height: '720px',
    printBackground: true,
    preferCSSPageSize: true,
    margin: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
  })
  console.log('Wrote 16:9 vanisetu-pitch-deck.pdf')
} finally {
  await browser.close()
}
