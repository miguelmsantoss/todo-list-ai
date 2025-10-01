import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { getTasks } from '@/app/actions/tasks'
import { getCategories } from '@/app/actions/categories'

export default async function Home() {
  const [tasks, categories] = await Promise.all([
    getTasks(),
    getCategories(),
  ])

  const completedTasks = tasks.filter((task: { done: boolean }) => task.done).length
  const totalTasks = tasks.length

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome to your Todo List</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Tasks Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className="text-3xl font-bold">{totalTasks}</p>
              <p className="text-sm text-gray-600">Total Tasks</p>
              <div className="pt-4">
                <div className="flex justify-between text-sm mb-1">
                  <span>Completed</span>
                  <span>{completedTasks} / {totalTasks}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0}%` }}
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Categories</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className="text-3xl font-bold">{categories.length}</p>
              <p className="text-sm text-gray-600">Total Categories</p>
              <div className="pt-4">
                <Link href="/categories">
                  <Button variant="outline" className="w-full">
                    Manage Categories
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <Link href="/tasks">
              <Button>View All Tasks</Button>
            </Link>
            <Link href="/categories">
              <Button variant="outline">View Categories</Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      {totalTasks === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <h3 className="text-lg font-semibold mb-2">Get Started</h3>
            <p className="text-gray-600 mb-4">
              You don&apos;t have any tasks yet. Start by creating a category and adding your first task.
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="/categories">
                <Button>Create Category</Button>
              </Link>
              <Link href="/tasks">
                <Button variant="outline">Add Task</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
