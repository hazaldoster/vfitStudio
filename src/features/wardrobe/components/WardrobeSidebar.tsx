import { useState } from 'react'
import { CategoryType } from '@/shared/types'
import { CategoryTabs } from './CategoryTabs'
import { ItemsGrid } from './ItemsGrid'
import { ItemUpload } from './ItemUpload'
import { useAppStore } from '@/shared/store'

const categories: { id: CategoryType; label: string }[] = [
  { id: 'clothes', label: 'Kıyafet' },
  { id: 'shoes', label: 'Ayakkabı' },
  { id: 'accessories', label: 'Aksesuar' },
  { id: 'hair', label: 'Saç' }
]

export function WardrobeSidebar() {
  const [activeCategory, setActiveCategory] = useState<CategoryType>('clothes')
  const items = useAppStore(state => state.items.filter(item => item.category === activeCategory))

  return (
    <div className="w-96 bg-slate-800 border-r border-slate-700 flex flex-col">
      <div className="p-4 border-b border-slate-700">
        <h2 className="text-lg font-semibold text-white mb-4">Kategoriler</h2>
        <CategoryTabs
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <ItemUpload category={activeCategory} />
        <ItemsGrid items={items} category={activeCategory} />
      </div>
    </div>
  )
}

