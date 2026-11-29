// MécaVision – programme Windows / Mac (Electron)
const { app, BrowserWindow, shell, session } = require('electron');
const path = require('path');
const OBD = /OBD|ELM|V-?LINK|VGATE|VEEPEAK|KONNWEI|OBDLINK|ICAR|CAR|BLE/i;
function createWindow() {
  const win = new BrowserWindow({
    width: 480, height: 900, minWidth: 380, minHeight: 600, title: 'MécaVision', backgroundColor: '#161e27',
    icon: path.join(__dirname, 'app', 'icon-512.png'), autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, sandbox: true }
  });
  // Liens externes (WhatsApp, téléphone, site) : ouverts dans le navigateur ou l'application du système
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^(https?:|tel:|mailto:|whatsapp:)/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('file:')) { e.preventDefault(); shell.openExternal(url); } });
  // Bluetooth LE : choisit l'adaptateur OBD2 trouvé (sinon le premier appareil après 12 s)
  let pick = null, timer = null;
  win.webContents.on('select-bluetooth-device', (event, devices, callback) => {
    event.preventDefault();
    if (!pick) { pick = callback; timer = setTimeout(() => { if (pick) { const d = devices[0]; pick(d ? d.deviceId : ''); pick = null; } }, 12000); }
    const d = devices.find(x => OBD.test(x.deviceName || ''));
    if (d && pick) { clearTimeout(timer); pick(d.deviceId); pick = null; }
  });
  // Câble USB : choisit le premier port série (adaptateur ELM327 USB)
  session.defaultSession.on('select-serial-port', (event, ports, wc, callback) => { event.preventDefault(); callback(ports[0] ? ports[0].portId : ''); });
  session.defaultSession.setPermissionCheckHandler(() => true);
  session.defaultSession.setDevicePermissionHandler(() => true);
  session.defaultSession.setPermissionRequestHandler((wc, perm, cb) => cb(['media', 'geolocation', 'notifications', 'serial', 'bluetooth', 'clipboard-sanitized-write'].includes(perm)));
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
}
app.whenReady().then(createWindow);
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
