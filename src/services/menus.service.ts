import { IMenu } from '../models/menu.model';
import * as menusRepository from '../repositories/menus.repository';
import { uploadToCloudinary, deleteFromCloudinary } from './upload.service';
import { sendMenuCreatedEmail } from './email.service';
import * as usersRepository from '../repositories/users.repository';
import { AppError } from '../errors/AppError';

function ownerIdOf(createdBy: unknown): string {
  if (createdBy && typeof createdBy === 'object' && '_id' in createdBy) {
    return String((createdBy as { _id: unknown })._id);
  }
  return String(createdBy);
}

export async function getAll(userId: string): Promise<IMenu[]> {
  return menusRepository.findAll(userId);
}

export async function getById(id: string): Promise<IMenu> {
  const menu = await menusRepository.findById(id);
  if (!menu) throw new AppError(404, 'Menú no encontrado');
  return menu;
}

export async function create(
  data: {
    name: string;
    sku: string;
    description?: string;
    category: IMenu['category'];
    price: number;
    portions: number;
  },
  userId: string,
  file?: Express.Multer.File,
): Promise<IMenu> {
  let imageUrl: string | undefined;
  let imagePublicId: string | undefined;

  if (file) {
    const result = await uploadToCloudinary(file.buffer, 'bootcamp/menus');
    imageUrl = result.url;
    imagePublicId = result.publicId;
  }

  const menu = await menusRepository.create({ ...data, imageUrl, imagePublicId, createdBy: userId });

  const user = await usersRepository.findById(userId);
  if (user) {
    sendMenuCreatedEmail(user.email, user.name, menu.name).catch((err) =>
      console.error('Error enviando correo de creación de menú:', err),
    );
  }

  return menu;
}

export async function update(
  id: string,
  userId: string,
  data: Partial<{
    name: string;
    sku: string;
    description: string;
    category: IMenu['category'];
    price: number;
    portions: number;
  }>,
): Promise<IMenu> {
  const menu = await menusRepository.findById(id);
  if (!menu) throw new AppError(404, 'Menú no encontrado');
  if (ownerIdOf(menu.createdBy) !== userId) throw new AppError(403, 'No tienes permiso');

  const updated = await menusRepository.update(id, data);
  if (!updated) throw new AppError(500, 'Error al actualizar');
  return updated;
}

export async function updateImage(
  id: string,
  userId: string,
  file: Express.Multer.File,
): Promise<IMenu> {
  const menu = await menusRepository.findById(id);
  if (!menu) throw new AppError(404, 'Menú no encontrado');
  if (ownerIdOf(menu.createdBy) !== userId) throw new AppError(403, 'No tienes permiso');

  if (menu.imagePublicId) {
    await deleteFromCloudinary(menu.imagePublicId);
  }

  const { url, publicId } = await uploadToCloudinary(file.buffer, 'bootcamp/menus');
  const updated = await menusRepository.updateImage(id, url, publicId);
  if (!updated) throw new AppError(500, 'Error al actualizar imagen');
  return updated;
}

export async function remove(id: string, userId: string): Promise<void> {
  const menu = await menusRepository.findById(id);
  if (!menu) throw new AppError(404, 'Menú no encontrado');
  if (ownerIdOf(menu.createdBy) !== userId) throw new AppError(403, 'No tienes permiso');

  if (menu.imagePublicId) {
    await deleteFromCloudinary(menu.imagePublicId);
  }

  await menusRepository.remove(id);
}
