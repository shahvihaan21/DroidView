"use strict";
const electron = require("electron");
electron.contextBridge.exposeInMainWorld("droidview", {
  navigate: (url) => electron.ipcRenderer.invoke("preview:navigate", url),
  refresh: () => electron.ipcRenderer.send("preview:refresh"),
  setBounds: (bounds) => electron.ipcRenderer.send("preview:bounds", bounds),
  setDevice: (profile, touchEnabled) => electron.ipcRenderer.send("preview:device", profile, touchEnabled),
  openDevTools: () => electron.ipcRenderer.send("preview:devtools"),
  onStatus: (callback) => {
    const listener = (_event, status) => callback(status);
    electron.ipcRenderer.on("preview:status", listener);
    return () => electron.ipcRenderer.removeListener("preview:status", listener);
  },
  onDiagnostic: (callback) => {
    const listener = (_event, message) => callback(message);
    electron.ipcRenderer.on("preview:diagnostic", listener);
    return () => electron.ipcRenderer.removeListener("preview:diagnostic", listener);
  },
  onBoundsRequest: (callback) => {
    const listener = () => callback();
    electron.ipcRenderer.on("preview:request-bounds", listener);
    return () => electron.ipcRenderer.removeListener("preview:request-bounds", listener);
  }
});
