import { IMenu } from '../models/menu.model';
import * as menusRepository from '../repositories/menus.repository';
import { CreateMenuDto, UpdateMenuDto } from '../schemas/menu.schema';
import { AppError } from '../errors/AppError';

export async function getAll(): Promise<IMenu[]> {
  return menusRepository.findAll();
}

export async function getById(id: string): Promise<IMenu> {
  const menu = await menusRepository.findById(id);
  if (!menu) throw new AppError(404, 'Menú no encontrado');
  return menu;
}

export async function create(dto: CreateMenuDto, userId: string): Promise<IMenu> {
  return menusRepository.create({ ...dto, createdBy: userId });
}

export async function update(id: string, dto: UpdateMenuDto): Promise<IMenu> {
  await getById(id);
  const updated = await menusRepository.updateById(id, dto);
  if (!updated) throw new AppError(404, 'Menú no encontrado');
  return updated;
}

export async function remove(id: string): Promise<void> {
  const deleted = await menusRepository.deleteById(id);
  if (!deleted) throw new AppError(404, 'Menú no encontrado');
}
