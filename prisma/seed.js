
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  await prisma.adoption.deleteMany().catch(() => {})
  await prisma.pet.deleteMany().catch(() => {})

  await prisma.pet.createMany({
    data: [
      { name: '콩이', age: 1, breed: '믹스', photo: '/pets/pixel-dog-1.png' },
      { name: '초코', age: 2, breed: '믹스', photo: '/pets/pixel-dog-2.png' },
      { name: '라떼', age: 3, breed: '믹스', photo: '/pets/pixel-cat-1.png' },
      { name: '별이', age: 1, breed: '믹스', photo: '/pets/pixel-cat-2.png' },
    ],
  })
  console.log('Seeded ✅')
}

main().finally(() => prisma.$disconnect())
