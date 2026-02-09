import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🧹 Cleaning tables...');

  await prisma.attendance.deleteMany();
  await prisma.employee.deleteMany();
  await prisma.designation.deleteMany();
  await prisma.department.deleteMany();

  console.log('✅ All records deleted');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
