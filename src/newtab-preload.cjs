const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('jarvis', Object.freeze({ search: value => ipcRenderer.invoke('newtab:search',String(value||'').slice(0,4096)) }));
