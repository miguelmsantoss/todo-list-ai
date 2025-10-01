'use server'

import { revalidatePath } from 'next/cache'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'

export async function getTasks(categoryId?: string) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return []
    }

    const tasks = await prisma.task.findMany({
      where: {
        userId: session.user.id,
        ...(categoryId ? { categoryId } : {})
      },
      include: {
        category: true,
      },
      orderBy: { title: 'asc' },
    })

    // Sort by priority: high -> medium -> low
    const priorityOrder = { high: 1, medium: 2, low: 3 }
    return tasks.sort((a, b) => {
      const priorityA = priorityOrder[a.priority as keyof typeof priorityOrder] || 2
      const priorityB = priorityOrder[b.priority as keyof typeof priorityOrder] || 2
      return priorityA - priorityB
    })
  } catch (error) {
    console.error('Failed to fetch tasks:', error)
    throw new Error('Failed to fetch tasks')
  }
}

export async function createTask(title: string, categoryId: string, priority: string = 'medium') {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      throw new Error('Unauthorized')
    }

    if (!title || title.trim() === '') {
      throw new Error('Task title is required')
    }

    if (!categoryId) {
      throw new Error('Category is required')
    }

    const task = await prisma.task.create({
      data: {
        title: title.trim(),
        categoryId,
        userId: session.user.id,
        priority,
      },
    })

    revalidatePath('/tasks')
    revalidatePath('/')
    return task
  } catch (error) {
    console.error('Failed to create task:', error)
    throw new Error('Failed to create task')
  }
}

export async function updateTask(id: string, data: { title?: string; done?: boolean; priority?: string }) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      throw new Error('Unauthorized')
    }

    if (data.title !== undefined && data.title.trim() === '') {
      throw new Error('Task title is required')
    }

    const task = await prisma.task.update({
      where: {
        id,
        userId: session.user.id
      },
      data: {
        ...(data.title !== undefined && { title: data.title.trim() }),
        ...(data.done !== undefined && { done: data.done }),
        ...(data.priority !== undefined && { priority: data.priority }),
      },
    })

    revalidatePath('/tasks')
    revalidatePath('/')
    return task
  } catch (error) {
    console.error('Failed to update task:', error)
    throw new Error('Failed to update task')
  }
}

export async function deleteTask(id: string) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      throw new Error('Unauthorized')
    }

    await prisma.task.delete({
      where: {
        id,
        userId: session.user.id
      },
    })

    revalidatePath('/tasks')
  } catch (error) {
    console.error('Failed to delete task:', error)
    throw new Error('Failed to delete task')
  }
}

export async function markAllTasksCompleted(categoryId?: string) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      throw new Error('Unauthorized')
    }

    // Build the where clause based on filter
    const whereClause = {
      userId: session.user.id,
      done: false,
      ...(categoryId ? { categoryId } : {})
    }

    // Update all non-completed tasks matching the filter
    const result = await prisma.task.updateMany({
      where: whereClause,
      data: {
        done: true,
      },
    })

    revalidatePath('/tasks')
    return { count: result.count }
  } catch (error) {
    console.error('Failed to mark all tasks as completed:', error)
    throw new Error('Failed to mark all tasks as completed')
  }
}