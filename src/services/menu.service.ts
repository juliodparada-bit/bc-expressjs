import { Menu, IMenu } from '../models/menu.model.js';
import type { CreateMenuDto, UpdateMenuDto } from '../schemas/menu.schema.js';

export async function findAll(): Promise<IMenu[]> {
  return Menu.find({ active: true }).sort({ createdAt: -1 });
}

export async function findById(id: string): Promise<IMenu | null> {
  return Menu.findById(id);
}

export async function create(data: CreateMenuDto, userId: string): Promise<IMenu> {
  return Menu.create({ ...data, createdBy: userId });
}

export async function update(
  id: string,
  data: UpdateMenuDto,
  requesterId: string,
  requesterRole: string
): Promise<IMenu | null> {
  const menu = await Menu.findById(id);
  if (!menu) return null;

  if (requesterRole !== 'admin' && menu.createdBy !== requesterId) {
    throw new Error('FORBIDDEN');
  }

  return Menu.findByIdAndUpdate(id, data, { new: true });
}

export async function remove(id: string): Promise<IMenu | null> {
  return Menu.findByIdAndDelete(id);
}
