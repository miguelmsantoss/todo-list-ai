'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Plus, Edit2, Trash2, CheckCircle2, Circle, AlertCircle } from 'lucide-react'
import { createCategory, updateCategory, deleteCategory } from '@/app/actions/categories'
import { useRouter } from 'next/navigation'

type CategoryWithStats = {
  id: string
  name: string
  _count: { tasks: number }
  tasks: Array<{
    done: boolean
    priority: string
  }>
}

interface EnhancedCategoryListProps {
  categories: CategoryWithStats[]
}

export function EnhancedCategoryList({ categories }: EnhancedCategoryListProps) {
  const [createOpen, setCreateOpen] = useState(false)
  const [editOpen, setEditOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [categoryName, setCategoryName] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<CategoryWithStats | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!categoryName.trim()) return

    setIsLoading(true)
    try {
      await createCategory(categoryName.trim())
      setCategoryName('')
      setCreateOpen(false)
      router.refresh()
    } catch (error) {
      alert('Failed to create category')
    } finally {
      setIsLoading(false)
    }
  }

  const handleEdit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedCategory || !categoryName.trim()) return

    setIsLoading(true)
    try {
      await updateCategory(selectedCategory.id, categoryName.trim())
      setCategoryName('')
      setSelectedCategory(null)
      setEditOpen(false)
      router.refresh()
    } catch (error) {
      alert('Failed to update category')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!selectedCategory) return

    setIsLoading(true)
    try {
      await deleteCategory(selectedCategory.id)
      setSelectedCategory(null)
      setDeleteOpen(false)
      router.refresh()
    } catch (error) {
      alert('Failed to delete category')
    } finally {
      setIsLoading(false)
    }
  }

  const getCategoryStats = (category: CategoryWithStats) => {
    const total = category._count.tasks
    const completed = category.tasks.filter(t => t.done).length
    const pending = total - completed
    const highPriority = category.tasks.filter(t => t.priority === 'high' && !t.done).length
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0

    return { total, completed, pending, highPriority, completionRate }
  }

  return (
    <div className="space-y-6">
      {/* Header with Create Button */}
      <Card className="border-gray-200">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-800">Your Categories</h2>
              <p className="text-sm text-gray-600 mt-1">
                {categories.length} {categories.length === 1 ? 'category' : 'categories'} total
              </p>
            </div>
            <Dialog open={createOpen} onOpenChange={setCreateOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  New Category
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create New Category</DialogTitle>
                  <DialogDescription>
                    Add a new category to organize your tasks
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleCreate}>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="category-name">Category Name</Label>
                      <Input
                        id="category-name"
                        placeholder="e.g., Work, Personal, Shopping"
                        value={categoryName}
                        onChange={(e) => setCategoryName(e.target.value)}
                        disabled={isLoading}
                        autoFocus
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setCreateOpen(false)}
                      disabled={isLoading}
                    >
                      Cancel
                    </Button>
                    <Button type="submit" disabled={isLoading || !categoryName.trim()}>
                      {isLoading ? 'Creating...' : 'Create Category'}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </CardContent>
      </Card>

      {/* Categories Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => {
          const stats = getCategoryStats(category)
          return (
            <Card key={category.id} className="hover:shadow-lg transition-shadow border-gray-200">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-xl text-gray-800">{category.name}</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">
                      {stats.total} {stats.total === 1 ? 'task' : 'tasks'}
                    </p>
                  </div>
                  <div className="flex gap-1">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        setSelectedCategory(category)
                        setCategoryName(category.name)
                        setEditOpen(true)
                      }}
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        setSelectedCategory(category)
                        setDeleteOpen(true)
                      }}
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Completion</span>
                    <span className="font-medium text-gray-800">{stats.completionRate}%</span>
                  </div>
                  <Progress value={stats.completionRate} className="h-2" />
                </div>

                {/* Stats Badges */}
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className="gap-1 bg-green-50 text-green-700 border-green-200">
                    <CheckCircle2 className="h-3 w-3" />
                    {stats.completed} Done
                  </Badge>
                  <Badge variant="outline" className="gap-1 bg-gray-50 text-gray-700 border-gray-200">
                    <Circle className="h-3 w-3" />
                    {stats.pending} Pending
                  </Badge>
                  {stats.highPriority > 0 && (
                    <Badge variant="outline" className="gap-1 bg-red-50 text-red-700 border-red-200">
                      <AlertCircle className="h-3 w-3" />
                      {stats.highPriority} High Priority
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Empty State */}
      {categories.length === 0 && (
        <Card className="border-gray-200 border-dashed">
          <CardContent className="py-12 text-center">
            <div className="flex flex-col items-center gap-2">
              <div className="rounded-full bg-gray-100 p-3">
                <Plus className="h-6 w-6 text-gray-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">No categories yet</h3>
              <p className="text-sm text-gray-600 max-w-sm">
                Create your first category to start organizing your tasks
              </p>
              <Button
                className="mt-4"
                onClick={() => setCreateOpen(true)}
              >
                Create Category
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Edit Modal */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Category</DialogTitle>
            <DialogDescription>
              Update the category name
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleEdit}>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="edit-category-name">Category Name</Label>
                <Input
                  id="edit-category-name"
                  value={categoryName}
                  onChange={(e) => setCategoryName(e.target.value)}
                  disabled={isLoading}
                  autoFocus
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setEditOpen(false)}
                disabled={isLoading}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isLoading || !categoryName.trim()}>
                {isLoading ? 'Saving...' : 'Save Changes'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Modal */}
      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Category</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete "{selectedCategory?.name}"? This will also delete all tasks in this category. This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteOpen(false)}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={isLoading}
            >
              {isLoading ? 'Deleting...' : 'Delete Category'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
