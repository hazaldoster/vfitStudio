import { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload } from 'lucide-react'
import { CategoryType, ImageItem } from '@/shared/types'
import { useAppStore } from '@/shared/store'

interface ItemUploadProps {
  category: CategoryType
}

export function ItemUpload({ category }: ItemUploadProps) {
  const addItem = useAppStore(state => state.addItem)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    acceptedFiles.forEach((file) => {
      const reader = new FileReader()
      
      reader.onload = () => {
        const item: ImageItem = {
          id: `${category}-${Date.now()}-${Math.random()}`,
          name: file.name,
          url: reader.result as string,
          category
        }
        addItem(item)
      }
      
      reader.readAsDataURL(file)
    })
  }, [category, addItem])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.webp']
    },
    multiple: true
  })

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-lg p-6 mb-4 cursor-pointer transition-colors ${
        isDragActive
          ? 'border-primary-500 bg-primary-500/10'
          : 'border-slate-600 hover:border-slate-500 bg-slate-700/50'
      }`}
    >
      <input {...getInputProps()} />
      <div className="flex flex-col items-center gap-2 text-center">
        <Upload className={`w-8 h-8 ${isDragActive ? 'text-primary-500' : 'text-slate-400'}`} />
        <p className="text-sm text-slate-300 font-medium">
          {isDragActive ? 'Bırakın...' : 'Görsel Yükle'}
        </p>
        <p className="text-xs text-slate-500">
          Sürükle bırak veya tıkla
        </p>
      </div>
    </div>
  )
}

