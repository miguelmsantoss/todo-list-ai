'use server'

import { revalidatePath } from 'next/cache'
import { prisma } from '@/lib/prisma'

export async function getTasks(categoryId?: string) {
  try {
    const tasks = await prisma.task.findMany({
      where: categoryId ? { categoryId } : undefined,
      include: {
        category: true,
      },
      orderBy: { title: 'asc' },
    })
    return tasks
  } catch (error) {
    console.error('Failed to fetch tasks:', error)
    throw new Error('Failed to fetch tasks')
  }
}

export async function createTask(title: string, categoryId: string) {
  try {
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
      },
    })

    revalidatePath('/tasks')
    return task
  } catch (error) {
    console.error('Failed to create task:', error)
    throw new Error('Failed to create task')
  }
}

export async function updateTask(id: string, data: { title?: string; done?: boolean }) {
  try {
    if (data.title !== undefined && data.title.trim() === '') {
      throw new Error('Task title is required')
    }

    const task = await prisma.task.update({
      where: { id },
      data: {
        ...(data.title !== undefined && { title: data.title.trim() }),
        ...(data.done !== undefined && { done: data.done }),
      },
    })

    revalidatePath('/tasks')
    return task
  } catch (error) {
    console.error('Failed to update task:', error)
    throw new Error('Failed to update task')
  }
}

export async function deleteTask(id: string) {
  try {
    await prisma.task.delete({
      where: { id },
    })

    revalidatePath('/tasks')
  } catch (error) {
    console.error('Failed to delete task:', error)
    throw new Error('Failed to delete task')
  }
}

export async function markAllTasksCompleted(categoryId?: string) {
  try {
    // Build the where clause based on filter
    const whereClause = categoryId ? { categoryId } : {}

    // Update all non-completed tasks matching the filter
    const result = await prisma.task.updateMany({
      where: {
        ...whereClause,
        done: false, // Only update tasks that aren't already completed
      },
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