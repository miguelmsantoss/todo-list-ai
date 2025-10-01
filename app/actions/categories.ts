'use server'

import { revalidatePath } from 'next/cache'
import { prisma } from '@/lib/prisma'

export async function getCategories() {
  try {
    const categories = await prisma.category.findMany({
      include: {
        _count: {
          select: { tasks: true },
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
    if (!name || name.trim() === '') {
      throw new Error('Category name is required')
    }

    const category = await prisma.category.create({
      data: { name: name.trim() },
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
    if (!name || name.trim() === '') {
      throw new Error('Category name is required')
    }

    const category = await prisma.category.update({
      where: { id },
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
    await prisma.category.delete({
      where: { id },
    })

    revalidatePath('/categories')
    revalidatePath('/tasks')
  } catch (error) {
    console.error('Failed to delete category:', error)
    throw new Error('Failed to delete category')
  }
}