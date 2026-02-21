const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Create Test User
  await prisma.user.upsert({
    where: { email: 'test.user@example.com' },
    update: {},
    create: {
      email: 'test.user@example.com',
      name: 'Test User',
    },
  });

  // Create Products
  const products = [
    { name: 'Laptop', description: 'Powerful gaming laptop', price: 1200, imageUrl: 'https://placehold.co/400' },
    { name: 'Headphones', description: 'Noise cancelling', price: 200, imageUrl: 'https://placehold.co/400' },
    { name: 'Monitor', description: '4K Ultra HD', price: 400, imageUrl: 'https://placehold.co/400' },
  ];

  for (const p of products) {
    await prisma.product.create({ data: p });
  }
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());