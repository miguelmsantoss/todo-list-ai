import { getCategories } from '@/app/actions/categories'
import { EnhancedCategoryList } from '@/components/enhanced-category-list'

export default async function CategoriesPage() {
  const categories = await getCategories()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Categories</h1>
        <p className="text-gray-600 mt-2">Organize and manage your task categories with detailed insights</p>
      </div>
      <EnhancedCategoryList categories={categories} />
    </div>
  )
}