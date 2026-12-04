import { contextBridge } from 'electron'

// Phase 1: nothing to expose yet beyond the platform name.
// Add renderer-facing APIs here later; keep Node out of the renderer.
contextBridge.exposeInMainWorld('streamhub', {
  platform: process.platform
})
