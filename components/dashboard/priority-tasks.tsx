'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckCircle2, Circle } from 'lucide-react'
import Link from 'next/link'

interface Task {
  id: string
  title: string
  done: boolean
  category: {
    id: string
    name: string
  }
}

interface PriorityTasksProps {
  tasks: Task[]
  title?: string
  description?: string
}

export function PriorityTasks({
  tasks,
  title = "Recent Tasks",
  description = "Latest tasks added"
}: PriorityTasksProps) {
  if (tasks.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-[200px] text-muted-foreground">
            No tasks yet
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-accent transition-colors"
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                {task.done ? (
                  <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0" />
                ) : (
                  <Circle className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <p className={`font-medium truncate ${task.done ? 'line-through text-muted-foreground' : ''}`}>
                    {task.title}
                  </p>
                </div>
              </div>
              <Badge variant="secondary" className="ml-2 flex-shrink-0">
                {task.category.name}
              </Badge>
            </div>
          ))}
        </div>
        <Link
          href="/tasks"
          className="block mt-4 text-sm text-center text-blue-600 hover:text-blue-700 font-medium"
        >
          View all tasks →
        </Link>
      </CardContent>
    </Card>
  )
}
