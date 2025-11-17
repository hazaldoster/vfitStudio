import { X, Check } from 'lucide-react'
import { ImageItem } from '@/shared/types'
import { useAppStore } from '@/shared/store'

interface ItemCardProps {
  item: ImageItem
}

export function ItemCard({ item }: ItemCardProps) {
  const { selectedItems, selectItem, removeItem } = useAppStore()
  const isSelected = selectedItems[item.category]?.id === item.id

  const handleSelect = () => {
    selectItem(item.category, isSelected ? null : item)
  }

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation()
    removeItem(item.id)
  }

  return (
    <div
      onClick={handleSelect}
      className={`relative group cursor-pointer rounded-lg overflow-hidden transition-all ${
        isSelected
          ? 'ring-2 ring-primary-500 shadow-lg'
          : 'hover:ring-2 hover:ring-slate-500'
      }`}
    >
      <div className="aspect-square bg-slate-700">
        <img
          src={item.url}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </div>

      {isSelected && (
        <div className="absolute top-2 left-2 bg-primary-500 text-white rounded-full p-1">
          <Check className="w-4 h-4" />
        </div>
      )}

      <button
        onClick={handleRemove}
        className="absolute top-2 right-2 bg-red-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500"
      >
        <X className="w-4 h-4" />
      </button>

      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2">
        <p className="text-xs text-white truncate">{item.name}</p>
      </div>
    </div>
  )
}

