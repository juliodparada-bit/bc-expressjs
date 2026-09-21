import { Menu, IMenu } from '../models/menu.model';

export async function findAll(userId: string): Promise<IMenu[]> {
  return Menu.find({ createdBy: userId }).sort({ createdAt: -1 });
}

export async function findById(id: string): Promise<IMenu | null> {
  return Menu.findById(id).populate('createdBy', 'name email');
}

export async function create(data: {
  name: string;
  sku: string;
  description?: string;
  category: IMenu['category'];
  price: number;
  portions: number;
  imageUrl?: string;
  imagePublicId?: string;
  createdBy: string;
}): Promise<IMenu> {
  return Menu.create(data);
}

export async function update(
  id: string,
  data: Partial<{
    name: string;
    sku: string;
    description: string;
    category: IMenu['category'];
    price: number;
    portions: number;
  }>,
): Promise<IMenu | null> {
  return Menu.findByIdAndUpdate(id, data, { new: true });
}

export async function updateImage(
  id: string,
  imageUrl: string,
  imagePublicId: string,
): Promise<IMenu | null> {
  return Menu.findByIdAndUpdate(id, { imageUrl, imagePublicId }, { new: true });
}

export async function remove(id: string): Promise<IMenu | null> {
  return Menu.findByIdAndDelete(id);
}
