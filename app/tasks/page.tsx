import { getTasks } from '@/app/actions/tasks'
import { getCategories } from '@/app/actions/categories'
import { TaskList } from '@/components/task-list'

export default async function TasksPage() {
  const [tasks, categories] = await Promise.all([
    getTasks(),
    getCategories(),
  ])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Tasks</h1>
        <p className="text-gray-600 mt-2">Manage your tasks</p>
      </div>
      <TaskList tasks={tasks} categories={categories} />
    </div>
  )
}