import { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, User } from 'lucide-react'
import { useAppStore } from '@/shared/store'

export function ModelUpload() {
  const setModelImage = useAppStore(state => state.setModelImage)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => {
      setModelImage({
        url: reader.result as string,
        name: file.name
      })
    }
    reader.readAsDataURL(file)
  }, [setModelImage])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.webp']
    },
    multiple: false
  })

  return (
    <div
      {...getRootProps()}
      className={`w-full max-w-md border-2 border-dashed rounded-xl p-12 cursor-pointer transition-all ${
        isDragActive
          ? 'border-primary-500 bg-primary-500/10 scale-105'
          : 'border-slate-600 hover:border-slate-500 bg-slate-800/50'
      }`}
    >
      <input {...getInputProps()} />
      <div className="flex flex-col items-center gap-4 text-center">
        <div className={`p-6 rounded-full ${isDragActive ? 'bg-primary-500/20' : 'bg-slate-700'}`}>
          <User className={`w-16 h-16 ${isDragActive ? 'text-primary-500' : 'text-slate-400'}`} />
        </div>
        <div>
          <p className="text-xl text-slate-200 font-semibold mb-2">
            {isDragActive ? 'Bırakın...' : 'Manken Görseli Yükle'}
          </p>
          <p className="text-sm text-slate-400">
            Manken fotoğrafını sürükle bırak veya tıkla
          </p>
          <p className="text-xs text-slate-500 mt-2">
            PNG, JPG, JPEG veya WEBP formatı desteklenir
          </p>
        </div>
        <div className="flex items-center gap-2 text-slate-500">
          <Upload className="w-5 h-5" />
          <span className="text-sm">Yüklemek için tıklayın</span>
        </div>
      </div>
    </div>
  )
}

