import { MenuModel, IMenu } from '../models/menu.model';
import { CreateMenuDto, UpdateMenuDto } from '../schemas/menu.schema';

export async function findAll(): Promise<IMenu[]> {
  return MenuModel.find().sort({ createdAt: -1 });
}

export async function findById(id: string): Promise<IMenu | null> {
  return MenuModel.findById(id);
}

export async function create(data: CreateMenuDto & { createdBy: string }): Promise<IMenu> {
  return MenuModel.create(data);
}

export async function updateById(id: string, data: UpdateMenuDto): Promise<IMenu | null> {
  return MenuModel.findByIdAndUpdate(id, data, { new: true, runValidators: true });
}

export async function deleteById(id: string): Promise<boolean> {
  const result = await MenuModel.findByIdAndDelete(id);
  return result !== null;
}
