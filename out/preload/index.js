// src/preload/index.ts
require("electron").contextBridge.exposeInMainWorld("streamhub", { platform: process.platform });
