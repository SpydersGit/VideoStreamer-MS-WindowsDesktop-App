// Launches the built app (out/) in Electron and checks the window shows "StreamHub".
// Run: npm run build && NODE_PATH=$(npm root -g) xvfb-run -a node scripts/smoke-electron.cjs
const { _electron } = require('playwright')

;(async () => {
  const app = await _electron.launch({
    executablePath: require('electron'),
    args: ['.', '--no-sandbox', '--disable-gpu'],
    cwd: __dirname + '/..'
  })
  const win = await app.firstWindow()
  await win.waitForSelector('h1')
  const title = await win.textContent('h1')
  const docTitle = await win.title()
  const platform = await win.evaluate(() => window.streamhub && window.streamhub.platform)
  const nodeInRenderer = await win.evaluate(() => typeof require !== 'undefined' || typeof process !== 'undefined')
  const bounds = await app.evaluate(({ BrowserWindow }) => {
    const w = BrowserWindow.getAllWindows()[0]
    const p = w.webContents.getLastWebPreferences()
    return { size: w.getSize(), bg: w.getBackgroundColor(), contextIsolation: p.contextIsolation, nodeIntegration: p.nodeIntegration }
  })
  const version = await app.evaluate(() => process.versions.electron)
  await win.screenshot({ path: 'screenshots/electron-window.png' })
  console.log(JSON.stringify({ h1: title, docTitle, electron: version, preloadPlatform: platform, nodeInRenderer, ...bounds }, null, 2))
  await app.close()
  if (title !== 'StreamHub') { console.error('FAIL: title mismatch'); process.exit(1) }
  console.log('PASS')
})().catch((e) => { console.error(e); process.exit(1) })
