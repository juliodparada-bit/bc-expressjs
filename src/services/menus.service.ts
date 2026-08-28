import { CreateMenuDto, UpdateMenuDto, Menu, PaginatedResponse, PaginationParams } from '../types';
import * as repo from '../repositories/menus.repository';

export async function findAll(params: PaginationParams): Promise<PaginatedResponse<Menu>> {
  const { page, limit } = params;
  const all = await repo.findAll();
  const start = (page - 1) * limit;
  const data = all.slice(start, start + limit);
  return { data, total: all.length, page, limit };
}

export async function findById(id: number): Promise<Menu | undefined> {
  return repo.findById(id);
}

export async function create(dto: CreateMenuDto): Promise<Menu> {
  if (dto.price <= 0) {
    throw new Error('El precio del menú debe ser mayor a 0');
  }
  return repo.create(dto);
}

export async function update(id: number, dto: UpdateMenuDto): Promise<Menu | undefined> {
  const exists = await repo.findById(id);
  if (!exists) {
    return undefined;
  }
  return repo.update(id, dto);
}

export async function remove(id: number): Promise<boolean> {
  const exists = await repo.findById(id);
  if (!exists) {
    return false;
  }
  return repo.remove(id);
}
