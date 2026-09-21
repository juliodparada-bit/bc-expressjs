import * as repo from '../repositories/menus.repository';
import type { CreateMenuDto, UpdateMenuDto } from '../schemas/menu.schema';

export async function getAll(page: number, limit: number, search?: string) {
  return repo.findAll(page, limit, search);
}

export async function getById(id: string) {
  return repo.findById(id);
}

export async function createMenu(dto: CreateMenuDto) {
  return repo.create(dto);
}

export async function updateMenu(id: string, dto: UpdateMenuDto) {
  return repo.update(id, dto);
}

export async function deleteMenu(id: string) {
  return repo.remove(id);
}
