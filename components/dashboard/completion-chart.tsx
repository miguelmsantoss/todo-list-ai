'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

interface CompletionChartProps {
  data: Array<{
    id: string
    name: string
    color: string
    totalTasks: number
    completedTasks: number
    pendingTasks: number
  }>
}

export function CompletionChart({ data }: CompletionChartProps) {
  const chartData = data
    .filter(category => category.totalTasks > 0)
    .map(category => ({
      name: category.name.length > 15 ? category.name.substring(0, 15) + '...' : category.name,
      completed: category.completedTasks,
      pending: category.pendingTasks
    }))

  if (chartData.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Completion Status by Category</CardTitle>
          <CardDescription>Completed vs pending tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-[300px] text-muted-foreground">
            No tasks to display
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Completion Status by Category</CardTitle>
        <CardDescription>Completed vs pending tasks</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="completed" fill="#10b981" name="Completed" />
            <Bar dataKey="pending" fill="#f59e0b" name="Pending" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
