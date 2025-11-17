import { useAppStore } from '@/shared/store'
import { ModelUpload } from './ModelUpload'

export function ModelCanvas() {
  const { modelImage, generatedImage, selectedItems } = useAppStore()

  const displayImage = generatedImage || modelImage?.url

  return (
    <div className="flex-1 bg-slate-900 flex flex-col">
      <div className="p-4 border-b border-slate-700">
        <h2 className="text-lg font-semibold text-white">Manken Görünümü</h2>
      </div>

      <div className="flex-1 flex items-center justify-center p-8">
        {!displayImage ? (
          <ModelUpload />
        ) : (
          <div className="relative max-w-2xl max-h-full">
            <img
              src={displayImage}
              alt="Model"
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
            />
            
            {!generatedImage && (
              <div className="absolute bottom-4 left-4 right-4 bg-slate-800/90 backdrop-blur-sm rounded-lg p-4">
                <h3 className="text-sm font-semibold text-white mb-2">Seçili Öğeler:</h3>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  {Object.entries(selectedItems).map(([key, item]) => (
                    <div key={key} className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${item ? 'bg-green-500' : 'bg-slate-600'}`} />
                      <span className="text-slate-300 capitalize">{key}</span>
                      {item && <span className="text-slate-400 text-xs">✓</span>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {generatedImage && (
              <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                ✨ AI Generated
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

