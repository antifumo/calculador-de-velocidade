const {app, BrowserWindow,nativeTheme} = require('electron')

const createWindow = () => {
  nativeTheme.themeSource = 'system'
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    icon:'src/public/img/calculadora.png',
    autoHideMenuBar:true,
  })
    win.loadFile('src/view/index.html')
}
app.whenReady().then(() => {
    createWindow()
})