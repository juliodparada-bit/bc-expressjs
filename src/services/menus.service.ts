import { AppError } from '../errors/AppError.js';
import type { CreateMenuDto, UpdateMenuDto } from '../types/index.js';
import type { IMenu } from '../models/menu.model.js';
import * as menusRepo from '../repositories/menus.repository.js';

export async function getAll(userId?: string): Promise<IMenu[]> {
  return menusRepo.findAllMenus(userId);
}

export async function getById(id: string): Promise<IMenu> {
  const menu = await menusRepo.findMenuById(id);
  if (!menu) throw new AppError(404, 'Menu not found');
  return menu;
}

export async function create(dto: CreateMenuDto, createdBy: string): Promise<IMenu> {
  const existing = await menusRepo.findMenuBySku(dto.sku);
  if (existing) throw new AppError(409, 'SKU already exists');
  return menusRepo.createMenu(dto, createdBy);
}

export async function update(
  id: string,
  dto: UpdateMenuDto,
  requesterId: string,
  requesterRole: string,
): Promise<IMenu> {
  const existing = await menusRepo.findMenuById(id);
  if (!existing) throw new AppError(404, 'Menu not found');

  if (existing.createdBy !== requesterId && requesterRole !== 'admin') {
    throw new AppError(403, 'Insufficient permissions');
  }

  const updated = await menusRepo.updateMenu(id, dto);
  if (!updated) throw new AppError(404, 'Menu not found');
  return updated;
}

export async function remove(
  id: string,
  requesterId: string,
  requesterRole: string,
): Promise<void> {
  const existing = await menusRepo.findMenuById(id);
  if (!existing) throw new AppError(404, 'Menu not found');

  if (existing.createdBy !== requesterId && requesterRole !== 'admin') {
    throw new AppError(403, 'Insufficient permissions');
  }

  await menusRepo.deleteMenu(id);
}
