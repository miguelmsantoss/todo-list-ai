'use client'

import { useState } from 'react'
import { Task, Category } from '@prisma/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { createTask, updateTask, deleteTask, markAllTasksCompleted } from '@/app/actions/tasks'

type TaskWithCategory = Task & {
  category: Category
}

interface TaskListProps {
  tasks: TaskWithCategory[]
  categories: Category[]
}

export function TaskList({ tasks, categories }: TaskListProps) {
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [newTaskCategoryId, setNewTaskCategoryId] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editingTitle, setEditingTitle] = useState('')
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [filterCategoryId, setFilterCategoryId] = useState<string>('all')
  const [isLoading, setIsLoading] = useState(false)
  const [isMarkingAll, setIsMarkingAll] = useState(false)

  const filteredTasks = filterCategoryId === 'all'
    ? tasks
    : tasks.filter((task) => task.categoryId === filterCategoryId)

  const completedCount = filteredTasks.filter((task) => task.done).length
  const totalCount = filteredTasks.length

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTaskTitle.trim() || !newTaskCategoryId) return

    setIsLoading(true)
    try {
      await createTask(newTaskTitle, newTaskCategoryId)
      setNewTaskTitle('')
      setNewTaskCategoryId('')
    } catch (error) {
      alert('Failed to create task')
    } finally {
      setIsLoading(false)
    }
  }

  const handleToggleDone = async (id: string, done: boolean) => {
    setIsLoading(true)
    try {
      await updateTask(id, { done: !done })
    } catch (error) {
      alert('Failed to update task')
    } finally {
      setIsLoading(false)
    }
  }

  const handleEdit = async (id: string) => {
    if (!editingTitle.trim()) return

    setIsLoading(true)
    try {
      await updateTask(id, { title: editingTitle })
      setEditingId(null)
      setEditingTitle('')
    } catch (error) {
      alert('Failed to update task')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!deleteId) return

    setIsLoading(true)
    try {
      await deleteTask(deleteId)
      setDeleteId(null)
    } catch (error) {
      alert('Failed to delete task')
    } finally {
      setIsLoading(false)
    }
  }

  const handleMarkAllCompleted = async () => {
    setIsMarkingAll(true)
    try {
      const categoryId = filterCategoryId === 'all' ? undefined : filterCategoryId
      const result = await markAllTasksCompleted(categoryId)

      if (result.count === 0) {
        alert('All tasks are already completed!')
      }
    } catch (error) {
      alert('Failed to mark all tasks as completed')
    } finally {
      setIsMarkingAll(false)
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Add New Task</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCreate} className="flex gap-2">
            <Input
              type="text"
              placeholder="Task title"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              disabled={isLoading}
              className="flex-1"
            />
            <Select
              value={newTaskCategoryId}
              onValueChange={setNewTaskCategoryId}
              disabled={isLoading}
            >
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              type="submit"
              disabled={isLoading || !newTaskTitle.trim() || !newTaskCategoryId}
            >
              Add
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium">Filter by category:</span>
              <Select value={filterCategoryId} onValueChange={setFilterCategoryId}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-sm text-gray-600">
                {completedCount} / {totalCount} completed
              </div>
              <Button
                variant="outline"
                onClick={handleMarkAllCompleted}
                disabled={isLoading || isMarkingAll || totalCount === 0 || completedCount === totalCount}
                aria-label={
                  filterCategoryId === 'all'
                    ? 'Mark all tasks as completed'
                    : 'Mark all tasks in current category as completed'
                }
              >
                {isMarkingAll ? 'Marking...' : 'Mark All Completed'}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-3">
        {filteredTasks.map((task) => (
          <Card key={task.id}>
            <CardContent className="pt-6">
              {editingId === task.id ? (
                <div className="space-y-3">
                  <Input
                    type="text"
                    value={editingTitle}
                    onChange={(e) => setEditingTitle(e.target.value)}
                    disabled={isLoading}
                    autoFocus
                  />
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => handleEdit(task.id)}
                      disabled={isLoading || !editingTitle.trim()}
                    >
                      Save
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setEditingId(null)
                        setEditingTitle('')
                      }}
                      disabled={isLoading}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-4">
                  <Checkbox
                    checked={task.done}
                    onCheckedChange={() => handleToggleDone(task.id, task.done)}
                    disabled={isLoading}
                  />
                  <div className="flex-1">
                    <span className={task.done ? 'line-through text-gray-500' : ''}>
                      {task.title}
                    </span>
                  </div>
                  <Badge variant="secondary">{task.category.name}</Badge>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setEditingId(task.id)
                        setEditingTitle(task.title)
                      }}
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => setDeleteId(task.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredTasks.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center text-gray-500">
            {filterCategoryId === 'all'
              ? 'No tasks yet. Create your first task above.'
              : 'No tasks in this category.'}
          </CardContent>
        </Card>
      )}

      <Dialog open={deleteId !== null} onOpenChange={(open) => !open && setDeleteId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Task</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this task? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteId(null)} disabled={isLoading}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete} disabled={isLoading}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}