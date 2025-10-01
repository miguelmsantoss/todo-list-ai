import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Clear existing data
  await prisma.task.deleteMany()
  await prisma.category.deleteMany()

  // Create categories
  const workCategory = await prisma.category.create({
    data: {
      name: 'Work',
    },
  })

  const personalCategory = await prisma.category.create({
    data: {
      name: 'Personal',
    },
  })

  // Create tasks
  await prisma.task.createMany({
    data: [
      {
        title: 'Complete project proposal',
        done: false,
        categoryId: workCategory.id,
      },
      {
        title: 'Review pull requests',
        done: false,
        categoryId: workCategory.id,
      },
      {
        title: 'Buy groceries',
        done: true,
        categoryId: personalCategory.id,
      },
      {
        title: 'Call dentist',
        done: false,
        categoryId: personalCategory.id,
      },
    ],
  })

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })