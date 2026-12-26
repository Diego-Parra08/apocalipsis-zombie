// Lo unico que la pagina puede pedirle al programa
const { contextBridge, ipcRenderer } = require('electron'); const v = ipcRenderer.sendSync('datos');
contextBridge.exposeInMainWorld('escritorio', { servidor: v.servidor, web: v.web, version: v.version, copia: v.copia, guarda: j => ipcRenderer.send('copia', String(j)), salir: () => ipcRenderer.send('salir'), reinicia: () => ipcRenderer.send('reinicia'), pantalla: () => ipcRenderer.send('pantalla'), aviso: f => ipcRenderer.on('aviso', (_e, m) => f(m)) });
