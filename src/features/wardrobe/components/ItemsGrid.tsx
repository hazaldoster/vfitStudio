import { ImageItem, CategoryType } from '@/shared/types'
import { ItemCard } from './ItemCard'

interface ItemsGridProps {
  items: ImageItem[]
  category: CategoryType
}

export function ItemsGrid({ items }: ItemsGridProps) {
  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-500 text-sm">Henüz görsel yüklenmedi</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-3">
      {items.map((item) => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  )
}

