const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  await prisma.product.createMany({
    data: [
      { name: "Laptop", description: "High performance", price: 999.99, imageUrl: "https://placehold.co/400" },
      { name: "Headphones", description: "Noise cancelling", price: 199.99, imageUrl: "https://placehold.co/400" },
    ]
  })
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect())