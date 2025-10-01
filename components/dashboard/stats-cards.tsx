'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle2, Circle, ListTodo, FolderKanban, TrendingUp } from 'lucide-react'

interface StatsCardsProps {
  totalTasks: number
  completedTasks: number
  pendingTasks: number
  totalCategories: number
  completionRate: number
}

export function StatsCards({
  totalTasks,
  completedTasks,
  pendingTasks,
  totalCategories,
  completionRate
}: StatsCardsProps) {
  const stats = [
    {
      title: 'Total Tasks',
      value: totalTasks,
      icon: ListTodo,
      description: `${completedTasks} completed, ${pendingTasks} pending`,
      color: 'text-blue-600'
    },
    {
      title: 'Completed',
      value: completedTasks,
      icon: CheckCircle2,
      description: 'Tasks finished',
      color: 'text-green-600'
    },
    {
      title: 'Pending',
      value: pendingTasks,
      icon: Circle,
      description: 'Tasks remaining',
      color: 'text-amber-600'
    },
    {
      title: 'Categories',
      value: totalCategories,
      icon: FolderKanban,
      description: 'Active categories',
      color: 'text-gray-600'
    },
    {
      title: 'Completion Rate',
      value: `${completionRate}%`,
      icon: TrendingUp,
      description: 'Overall progress',
      color: 'text-blue-600'
    }
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.title} className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <Icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
