import { create } from 'zustand'
import { AppState, ImageItem, CategoryType, ModelImage } from './types'

export const useAppStore = create<AppState>((set) => ({
  modelImage: null,
  items: [],
  selectedItems: {
    clothes: null,
    shoes: null,
    accessories: null,
    hair: null
  },
  generatedImage: null,
  isGenerating: false,

  setModelImage: (image) => set({ modelImage: image }),

  addItem: (item) => set((state) => ({
    items: [...state.items, item]
  })),

  removeItem: (id) => set((state) => ({
    items: state.items.filter(item => item.id !== id),
    selectedItems: {
      ...state.selectedItems,
      ...(Object.entries(state.selectedItems).reduce((acc, [key, value]) => {
        if (value?.id === id) {
          acc[key as CategoryType] = null
        }
        return acc
      }, {} as Record<string, ImageItem | null>))
    }
  })),

  selectItem: (category, item) => set((state) => ({
    selectedItems: {
      ...state.selectedItems,
      [category]: item
    }
  })),

  setGeneratedImage: (url) => set({ generatedImage: url }),

  setIsGenerating: (status) => set({ isGenerating: status }),

  clearAll: () => set({
    modelImage: null,
    items: [],
    selectedItems: {
      clothes: null,
      shoes: null,
      accessories: null,
      hair: null
    },
    generatedImage: null,
    isGenerating: false
  })
}))

