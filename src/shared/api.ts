import axios from 'axios'

const API_URL = 'http://localhost:8000'

interface GenerateImageRequest {
  modelImage: string
  items: Record<string, any>
}

interface GenerateImageResponse {
  imageUrl: string
  success: boolean
  message?: string
}

export async function generateImage(data: GenerateImageRequest): Promise<GenerateImageResponse> {
  try {
    const response = await axios.post<GenerateImageResponse>(
      `${API_URL}/api/generate`,
      data,
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    )
    return response.data
  } catch (error) {
    console.error('API Error:', error)
    // Mock response for development
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          imageUrl: data.modelImage, // Şimdilik aynı görseli döndür
          success: true,
          message: 'Mock generation (backend not connected)'
        })
      }, 2000)
    })
  }
}

export async function saveGeneratedImage(imageData: string): Promise<void> {
  if (window.electronAPI) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
    const result = await window.electronAPI.saveImage(
      imageData,
      `vfit-studio-${timestamp}.png`
    )
    
    if (!result.success) {
      throw new Error(result.message || 'Save failed')
    }
  } else {
    // Fallback for browser
    const link = document.createElement('a')
    link.href = imageData
    link.download = `vfit-studio-${Date.now()}.png`
    link.click()
  }
}

