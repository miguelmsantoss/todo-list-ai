import { getCategories } from '@/app/actions/categories'
import { CategoryList } from '@/components/category-list'

export default async function CategoriesPage() {
  const categories = await getCategories()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Categories</h1>
        <p className="text-gray-600 mt-2">Manage your task categories</p>
      </div>
      <CategoryList categories={categories} />
    </div>
  )
}