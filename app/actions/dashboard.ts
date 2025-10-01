'use server'

import prisma from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { auth } from '@/lib/auth'

export async function getDashboardStats() {
  const session = await auth()
  if (!session?.user?.id) {
    return {
      totalTasks: 0,
      completedTasks: 0,
      pendingTasks: 0,
      totalCategories: 0,
      completionRate: 0,
      categoriesWithTasks: []
    }
  }

  const [
    totalTasks,
    completedTasks,
    pendingTasks,
    totalCategories,
    categoriesWithTasks
  ] = await Promise.all([
    prisma.task.count({ where: { userId: session.user.id } }),
    prisma.task.count({ where: { userId: session.user.id, done: true } }),
    prisma.task.count({ where: { userId: session.user.id, done: false } }),
    prisma.category.count({ where: { userId: session.user.id } }),
    prisma.category.findMany({
      where: { userId: session.user.id },
      include: {
        tasks: true
      }
    })
  ])

  const completionRate = totalTasks > 0
    ? Math.round((completedTasks / totalTasks) * 100)
    : 0

  return {
    totalTasks,
    completedTasks,
    pendingTasks,
    totalCategories,
    completionRate,
    categoriesWithTasks
  }
}

export async function getTaskDistributionByCategory() {
  const session = await auth()
  if (!session?.user?.id) {
    return []
  }

  const categories = await prisma.category.findMany({
    where: { userId: session.user.id },
    include: {
      tasks: true
    }
  })

  return categories.map(category => ({
    id: category.id,
    name: category.name,
    color: '#3b82f6',
    totalTasks: category.tasks.length,
    completedTasks: category.tasks.filter(t => t.done).length,
    pendingTasks: category.tasks.filter(t => !t.done).length
  }))
}

export async function getPriorityTasks(limit: number = 5) {
  const session = await auth()
  if (!session?.user?.id) {
    return []
  }

  const tasks = await prisma.task.findMany({
    where: {
      userId: session.user.id,
      done: false
    },
    include: {
      category: true
    },
    take: limit
  })

  return tasks
}

export async function getRecentTasks(limit: number = 5) {
  const session = await auth()
  if (!session?.user?.id) {
    return []
  }

  const tasks = await prisma.task.findMany({
    where: { userId: session.user.id },
    include: {
      category: true
    },
    take: limit
  })

  return tasks
}

export async function quickAddTask(title: string, categoryId: string, priority: string = 'medium') {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { success: false, error: 'Unauthorized' }
    }

    await prisma.task.create({
      data: {
        title,
        categoryId,
        userId: session.user.id,
        priority
      }
    })

    revalidatePath('/')
    revalidatePath('/tasks')

    return { success: true }
  } catch (error) {
    return { success: false, error: 'Failed to create task' }
  }
}
