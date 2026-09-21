import { MenuModel, type IMenu } from '../models/menu.model.js';
import type { CreateMenuDto, UpdateMenuDto } from '../types/index.js';

export async function findAllMenus(createdBy?: string): Promise<IMenu[]> {
  const filter = createdBy ? { createdBy } : {};
  return MenuModel.find(filter).lean<IMenu[]>().exec();
}

export async function findMenuById(id: string): Promise<IMenu | null> {
  return MenuModel.findById(id).lean<IMenu>().exec();
}

export async function findMenuBySku(sku: string): Promise<IMenu | null> {
  return MenuModel.findOne({ sku }).lean<IMenu>().exec();
}

export async function createMenu(dto: CreateMenuDto, createdBy: string): Promise<IMenu> {
  const menu = new MenuModel({ ...dto, createdBy });
  return menu.save() as unknown as IMenu;
}

export async function updateMenu(id: string, dto: UpdateMenuDto): Promise<IMenu | null> {
  return MenuModel.findByIdAndUpdate(id, dto, { new: true }).lean<IMenu>().exec();
}

export async function deleteMenu(id: string): Promise<IMenu | null> {
  return MenuModel.findByIdAndDelete(id).lean<IMenu>().exec();
}
