import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('electronAPI', {
  saveImage: (imageData: string, fileName: string) => 
    ipcRenderer.invoke('save-image', imageData, fileName),
  
  selectFile: () => 
    ipcRenderer.invoke('select-file')
})

export {}

