import * as repo from '../repositories/menus.repository';
import { AppError } from '../errors/AppError';
import type { CreateMenuDto, UpdateMenuDto } from '../schemas/menus.schema';

export async function listMenus(page: number, limit: number) {
  return repo.findAll(page, limit);
}

export async function getMenu(id: string) {
  const menu = await repo.findById(id);
  if (!menu) {
    throw new AppError(404, 'Menú no encontrado');
  }
  return menu;
}

export async function createMenu(data: CreateMenuDto) {
  return repo.create(data);
}

export async function updateMenu(id: string, data: UpdateMenuDto) {
  return repo.update(id, data);
}

export async function deleteMenu(id: string): Promise<void> {
  return repo.remove(id);
}
