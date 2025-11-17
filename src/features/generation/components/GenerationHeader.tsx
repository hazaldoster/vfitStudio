import { Sparkles, RefreshCw, Save, Trash2 } from 'lucide-react'
import { useAppStore } from '@/shared/store'
import { generateImage, saveGeneratedImage } from '@/shared/api'

export function GenerationHeader() {
  const { 
    modelImage, 
    selectedItems, 
    isGenerating, 
    setIsGenerating,
    setGeneratedImage,
    clearAll,
    generatedImage
  } = useAppStore()

  const hasSelections = Object.values(selectedItems).some(item => item !== null)
  const canGenerate = modelImage && hasSelections && !isGenerating

  const handleGenerate = async () => {
    if (!canGenerate) return

    setIsGenerating(true)
    try {
      const result = await generateImage({
        modelImage: modelImage.url,
        items: selectedItems
      })
      setGeneratedImage(result.imageUrl)
    } catch (error) {
      console.error('Generation failed:', error)
      alert('Görsel oluşturma başarısız oldu. Backend bağlantısını kontrol edin.')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleSave = async () => {
    if (!generatedImage) return

    try {
      await saveGeneratedImage(generatedImage)
      alert('Görsel başarıyla kaydedildi!')
    } catch (error) {
      console.error('Save failed:', error)
      alert('Görsel kaydetme başarısız oldu.')
    }
  }

  const handleClear = () => {
    if (confirm('Tüm veriler silinecek. Emin misiniz?')) {
      clearAll()
    }
  }

  return (
    <header className="bg-slate-800 border-b border-slate-700 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Sparkles className="w-8 h-8 text-primary-500" />
          <div>
            <h1 className="text-2xl font-bold text-white">VFit Studio</h1>
            <p className="text-sm text-slate-400">AI-Powered Virtual Fashion Fitting</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleClear}
            className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            <span>Temizle</span>
          </button>

          <button
            onClick={handleSave}
            disabled={!generatedImage}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-500 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save className="w-4 h-4" />
            <span>Kaydet</span>
          </button>

          <button
            onClick={handleGenerate}
            disabled={!canGenerate}
            className="flex items-center gap-2 px-6 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                <span>Oluşturuluyor...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>AI ile Oluştur</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}

