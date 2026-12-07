const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('jarvis', {
  createTab: url => ipcRenderer.invoke('tab:create', url),
  activateTab: id => ipcRenderer.invoke('tab:activate', id),
  closeTab: id => ipcRenderer.invoke('tab:close', id),
  muteTab: id => ipcRenderer.invoke('tab:mute',id),
  togglePinTab: id => ipcRenderer.invoke('tab:toggle-pin',id),
  showTabMenu: id => ipcRenderer.invoke('tab:menu',id),
  restoreClosedTab: () => ipcRenderer.invoke('tab:restore-closed'),
  go: value => ipcRenderer.invoke('nav:go', value),
  back: () => ipcRenderer.invoke('nav:back'),
  forward: () => ipcRenderer.invoke('nav:forward'),
  reload: () => ipcRenderer.invoke('nav:reload'),
  stop: () => ipcRenderer.invoke('nav:stop'),
  findInPage: value => ipcRenderer.invoke('nav:find', value),
  setSidebar: open => ipcRenderer.invoke('sidebar:layout', open),
  pageContext: () => ipcRenderer.invoke('page:context'),
  ask: options => ipcRenderer.invoke('ai:ask', options),
  stopAI: () => ipcRenderer.invoke('ai:stop'),
  runActions: actions => ipcRenderer.invoke('ai:run-actions', actions),
  ollamaModels: url => ipcRenderer.invoke('settings:ollama', url),
  listDownloads: () => ipcRenderer.invoke('downloads:list'),
  openDownload: id => ipcRenderer.invoke('downloads:open', id),
  controlDownload: (id,action) => ipcRenderer.invoke('downloads:control',{id,action}),
  deleteDownload: id => ipcRenderer.invoke('downloads:delete',id),
  loadHistory: () => ipcRenderer.invoke('history:load'),
  saveHistory: items => ipcRenderer.invoke('history:save',items),
  listExtensions: () => ipcRenderer.invoke('extensions:list'),
  addExtension: () => ipcRenderer.invoke('extensions:add'),
  importExtension: () => ipcRenderer.invoke('extensions:import'),
  setExtensionEnabled: (id,enabled) => ipcRenderer.invoke('extensions:setEnabled',{id,enabled}),
  removeExtension: id => ipcRenderer.invoke('extensions:remove',id),
  checkUpdates: () => ipcRenderer.invoke('updates:check'),
  saveSettings: prefs => ipcRenderer.invoke('settings:save',prefs),
  openExternal: url => ipcRenderer.invoke('app:open-external', url),
  appearance: () => ipcRenderer.invoke('app:appearance'),
  on: (channel, callback) => {
    const allowed = ['tabs:changed','tab:focused','tab:loading','tab:navigated','tab:error','download:changed','appearance:changed','jarvis:selection','page:find-request','shortcut:find','shortcut:jarvis','shortcut:settings','shortcut:bookmarkbar','shortcut:escape','ui:toast'];
    if (allowed.includes(channel)) ipcRenderer.on(channel, (_event, data) => callback(data));
  }
});




