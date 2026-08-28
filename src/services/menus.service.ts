import { Menu, PaginatedResponse } from '../types';
import * as repo from '../repositories/menus.repository';
import { AppError } from '../errors/AppError';
import type { CreateMenuDto, UpdateMenuDto } from '../schemas/menu.schema';

interface FindAllOptions {
  page: number;
  limit: number;
}

export async function findAll(opts: FindAllOptions): Promise<PaginatedResponse<Menu>> {
  const { page, limit } = opts;
  const all = await repo.findAll();
  const start = (page - 1) * limit;
  const data = all.slice(start, start + limit);
  return { data, total: all.length, page, limit };
}

export async function findById(id: number): Promise<Menu> {
  const menu = await repo.findById(id);
  if (!menu) {
    throw new AppError(404, `Menu ${id} not found`);
  }
  return menu;
}

export async function create(dto: CreateMenuDto): Promise<Menu> {
  const exists = await repo.findByName(dto.name);
  if (exists) {
    throw new AppError(409, `Ya existe un menú con el nombre "${dto.name}"`);
  }
  return repo.create(dto);
}

export async function update(id: number, dto: UpdateMenuDto): Promise<Menu> {
  const exists = await repo.findById(id);
  if (!exists) {
    throw new AppError(404, `Menu ${id} not found`);
  }
  const updated = await repo.update(id, dto);
  return updated!;
}

export async function remove(id: number): Promise<void> {
  const exists = await repo.findById(id);
  if (!exists) {
    throw new AppError(404, `Menu ${id} not found`);
  }
  await repo.remove(id);
}
