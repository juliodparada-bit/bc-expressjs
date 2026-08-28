import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';
import { prisma } from '../lib/prisma';
import { AppError } from '../errors/AppError';
import type { CreateMenuDto, UpdateMenuDto } from '../schemas/menus.schema';

const menuInclude = { category: true } as const;

export async function findAll(page: number, limit: number) {
  const skip = (page - 1) * limit;
  const [data, total] = await Promise.all([
    prisma.menu.findMany({
      skip,
      take: limit,
      include: menuInclude,
      orderBy: { createdAt: 'desc' },
    }),
    prisma.menu.count(),
  ]);
  return { data, total, page, limit };
}

export async function findById(id: string) {
  return prisma.menu.findUnique({
    where: { id },
    include: menuInclude,
  });
}

export async function create(data: CreateMenuDto) {
  try {
    return await prisma.menu.create({
      data,
      include: menuInclude,
    });
  } catch (err) {
    if (err instanceof PrismaClientKnownRequestError && err.code === 'P2002') {
      throw new AppError(409, 'Ya existe un menú con ese valor');
    }
    throw err;
  }
}

export async function update(id: string, data: UpdateMenuDto) {
  try {
    return await prisma.menu.update({
      where: { id },
      data,
      include: menuInclude,
    });
  } catch (err) {
    if (err instanceof PrismaClientKnownRequestError && err.code === 'P2025') {
      throw new AppError(404, 'Menú no encontrado');
    }
    if (err instanceof PrismaClientKnownRequestError && err.code === 'P2002') {
      throw new AppError(409, 'Ya existe un menú con ese valor');
    }
    throw err;
  }
}

export async function remove(id: string): Promise<void> {
  try {
    await prisma.menu.delete({ where: { id } });
  } catch (err) {
    if (err instanceof PrismaClientKnownRequestError && err.code === 'P2025') {
      throw new AppError(404, 'Menú no encontrado');
    }
    throw err;
  }
}
