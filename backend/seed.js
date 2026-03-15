const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash('admin123', 10);

  const user = await prisma.user.create({
    data: {
      name: 'Admin',
      email: 'admin@gmail.com',
      phone: '0812-0000-0000',
      password: hashedPassword,
    },
  });

  console.log('Admin berhasil dibuat:', user);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());