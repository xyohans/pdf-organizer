const {contextBridge,ipcRenderer} = require('electron');
contextBridge.exposeInMainWorld('electronAPI', {
    save: (text) => ipcRenderer.invoke('save', text),
    fetch: () => ipcRenderer.invoke('fetch')
})