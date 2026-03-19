import { app, BrowserWindow } from 'electron'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

app.setPath('userData', path.join(app.getPath('temp'), 'pdv-electron'))
if (process.env.PDV_DISABLE_GPU === '1') app.disableHardwareAcceleration()

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    backgroundColor: '#0F1115',
    show: false,
  })

  win.once('ready-to-show', () => win.show())
  setTimeout(() => win.show(), 1500)
  if (!app.isPackaged) win.webContents.openDevTools({ mode: 'detach' })

  const devUrls = [
    process.env.VITE_DEV_SERVER_URL,
    'http://localhost:5173',
    'http://localhost:5174',
    'http://localhost:5175',
    'http://localhost:5176',
  ].filter(Boolean)

  let index = 0

  function loadFallback() {
    const distIndexHtml = path.join(__dirname, '..', 'dist', 'index.html')
    win.loadFile(distIndexHtml).catch(() => {
      win.loadURL(
        'data:text/html;charset=utf-8,' +
          encodeURIComponent(
            `<html><body style="margin:0;background:#0F1115;color:#E5E7EB;font-family:system-ui;padding:24px">
              <h2 style="margin:0 0 12px">PDV</h2>
              <div>Não foi possível carregar a interface.</div>
              <div style="margin-top:8px;opacity:.8">Tente rodar <b>npm run dev</b> e confirme o endereço do Vite.</div>
            </body></html>`,
          ),
      )
    })
  }

  function tryLoadNextUrl() {
    if (index >= devUrls.length) {
      loadFallback()
      return
    }

    const url = devUrls[index++]
    win.loadURL(url).catch(() => setTimeout(tryLoadNextUrl, 200))
  }

  win.webContents.on(
    'did-fail-load',
    (_event, _errorCode, _errorDescription, validatedURL, isMainFrame) => {
      if (!isMainFrame) return
      if (validatedURL.startsWith('http')) setTimeout(tryLoadNextUrl, 200)
    },
  )

  tryLoadNextUrl()
}

app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
