import { getDashboardStats, getTaskDistributionByCategory, getPriorityTasks } from '@/app/actions/dashboard'
import { getCategories } from '@/app/actions/categories'
import { StatsCards } from '@/components/dashboard/stats-cards'
import { TaskDistributionChart } from '@/components/dashboard/task-distribution-chart'
import { CompletionChart } from '@/components/dashboard/completion-chart'
import { PriorityTasks } from '@/components/dashboard/priority-tasks'
import { QuickAddModal } from '@/components/dashboard/quick-add-modal'

export default async function Home() {
  const [stats, distributionData, priorityTasks, categories] = await Promise.all([
    getDashboardStats(),
    getTaskDistributionByCategory(),
    getPriorityTasks(5),
    getCategories(),
  ])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome to your Todo List</p>
        </div>
        {categories.length > 0 && (
          <QuickAddModal categories={categories} />
        )}
      </div>

      {/* Stats Cards */}
      <StatsCards
        totalTasks={stats.totalTasks}
        completedTasks={stats.completedTasks}
        pendingTasks={stats.pendingTasks}
        totalCategories={stats.totalCategories}
        completionRate={stats.completionRate}
      />

      {/* Charts Section */}
      <div className="grid gap-6 lg:grid-cols-2">
        <TaskDistributionChart data={distributionData} />
        <CompletionChart data={distributionData} />
      </div>

      {/* Recent Tasks */}
      <PriorityTasks
        tasks={priorityTasks}
        title="Recent Tasks"
        description="Latest tasks added"
      />
    </div>
  )
}
