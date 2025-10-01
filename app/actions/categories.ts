'use server'

import { revalidatePath } from 'next/cache'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'

export async function getCategories() {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return []
    }

    const categories = await prisma.category.findMany({
      where: {
        userId: session.user.id
      },
      include: {
        _count: {
          select: { tasks: true },
        },
        tasks: {
          select: {
            done: true,
            priority: true,
          },
        },
      },
      orderBy: { name: 'asc' },
    })
    return categories
  } catch (error) {
    console.error('Failed to fetch categories:', error)
    throw new Error('Failed to fetch categories')
  }
}

export async function createCategory(name: string) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      throw new Error('Unauthorized')
    }

    if (!name || name.trim() === '') {
      throw new Error('Category name is required')
    }

    const category = await prisma.category.create({
      data: {
        name: name.trim(),
        userId: session.user.id
      },
    })

    revalidatePath('/categories')
    revalidatePath('/tasks')
    return category
  } catch (error) {
    console.error('Failed to create category:', error)
    throw new Error('Failed to create category')
  }
}

export async function updateCategory(id: string, name: string) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      throw new Error('Unauthorized')
    }

    if (!name || name.trim() === '') {
      throw new Error('Category name is required')
    }

    const category = await prisma.category.update({
      where: {
        id,
        userId: session.user.id
      },
      data: { name: name.trim() },
    })

    revalidatePath('/categories')
    revalidatePath('/tasks')
    return category
  } catch (error) {
    console.error('Failed to update category:', error)
    throw new Error('Failed to update category')
  }
}

export async function deleteCategory(id: string) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      throw new Error('Unauthorized')
    }

    await prisma.category.delete({
      where: {
        id,
        userId: session.user.id
      },
    })

    revalidatePath('/categories')
    revalidatePath('/tasks')
  } catch (error) {
    console.error('Failed to delete category:', error)
    throw new Error('Failed to delete category')
  }
}