import { PrismaClient } from '@prisma/client';
import { PrismaService } from 'prisma/prisma.service';

export async function generateEmployeeCode(
  prisma: PrismaService,
): Promise<string> {
  const counter = await prisma.counter.upsert({
    where: { id: 'EMP' },
    update: { value: { increment: 1 } },
    create: { id: 'EMP', value: 1 },
  });

  return `EMP-${String(counter.value).padStart(2, '0')}`;
}

export async function generateDeptCode(
  prisma: PrismaService,
): Promise<string> {
  const counter = await prisma.counter.upsert({
    where: { id: 'DEP' },
    update: { value: { increment: 1 } },
    create: { id: 'DEP', value: 1 },
  });

  return `EMP-${String(counter.value).padStart(2, '0')}`;
}

export async function generateDesignationCode(
  prisma: PrismaService,
  departmentCode: string
): Promise<string> {
  const counterId = `${departmentCode}-DES`;

  const counter = await prisma.counter.upsert({
    where: { id: counterId },
    update: { value: { increment: 1 } },
    create: { id: counterId, value: 1 },
  });

  return `${departmentCode}-${String(counter.value).padStart(2, '0')}`;
}
