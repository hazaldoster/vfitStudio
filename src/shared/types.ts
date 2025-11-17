export interface ImageItem {
  id: string
  name: string
  url: string
  category: CategoryType
  thumbnail?: string
}

export type CategoryType = 'clothes' | 'shoes' | 'accessories' | 'hair'

export interface ModelImage {
  url: string
  name: string
}

export interface AppState {
  modelImage: ModelImage | null
  items: ImageItem[]
  selectedItems: {
    clothes: ImageItem | null
    shoes: ImageItem | null
    accessories: ImageItem | null
    hair: ImageItem | null
  }
  generatedImage: string | null
  isGenerating: boolean
  
  // Actions
  setModelImage: (image: ModelImage | null) => void
  addItem: (item: ImageItem) => void
  removeItem: (id: string) => void
  selectItem: (category: CategoryType, item: ImageItem | null) => void
  setGeneratedImage: (url: string | null) => void
  setIsGenerating: (status: boolean) => void
  clearAll: () => void
}

export interface ElectronAPI {
  saveImage: (imageData: string, fileName: string) => Promise<{
    success: boolean
    path?: string
    message?: string
  }>
  selectFile: () => Promise<{
    path: string
    data: string
    name: string
  } | null>
}

declare global {
  interface Window {
    electronAPI: ElectronAPI
  }
}

