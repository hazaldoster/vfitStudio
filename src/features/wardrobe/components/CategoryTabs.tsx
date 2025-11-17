import { CategoryType } from '@/shared/types'
import { Shirt, Footprints, Watch, Scissors } from 'lucide-react'

interface CategoryTabsProps {
  categories: { id: CategoryType; label: string }[]
  activeCategory: CategoryType
  onCategoryChange: (category: CategoryType) => void
}

const iconMap: Record<CategoryType, any> = {
  clothes: Shirt,
  shoes: Footprints,
  accessories: Watch,
  hair: Scissors
}

export function CategoryTabs({ categories, activeCategory, onCategoryChange }: CategoryTabsProps) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {categories.map((category) => {
        const Icon = iconMap[category.id]
        const isActive = activeCategory === category.id
        
        return (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition-all ${
              isActive
                ? 'bg-primary-600 text-white shadow-lg'
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span className="font-medium">{category.label}</span>
          </button>
        )
      })}
    </div>
  )
}

