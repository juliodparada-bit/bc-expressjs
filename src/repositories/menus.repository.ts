import mongoose from 'mongoose';
import { Menu } from '../models/menu.model';
import { AppError } from '../errors/AppError';
import type { CreateMenuDto, UpdateMenuDto } from '../schemas/menu.schema';

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  totalPages: number;
}

function rethrow(err: unknown): never {
  if (err instanceof mongoose.Error.CastError) {
    throw new AppError(400, 'ID inválido');
  }
  if (typeof err === 'object' && err !== null && 'code' in err && (err as { code: number }).code === 11000) {
    throw new AppError(409, 'Ya existe un menú con ese SKU');
  }
  throw err;
}

export async function findAll(
  page: number,
  limit: number,
  search?: string,
): Promise<PaginatedResult<unknown>> {
  const skip = (page - 1) * limit;
  const filter = search ? { name: { $regex: search, $options: 'i' } } : {};
  const [data, total] = await Promise.all([
    Menu.find(filter).populate('category').sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    Menu.countDocuments(filter),
  ]);
  return { data, total, page, totalPages: Math.ceil(total / limit) || 0 };
}

export async function findById(id: string): Promise<unknown> {
  try {
    const menu = await Menu.findById(id).populate('category').lean();
    if (!menu) throw new AppError(404, 'Menú no encontrado');
    return menu;
  } catch (err) {
    if (err instanceof AppError) throw err;
    rethrow(err);
  }
}

export async function create(dto: CreateMenuDto): Promise<unknown> {
  try {
    const menu = await Menu.create(dto);
    return menu.toJSON();
  } catch (err) {
    rethrow(err);
  }
}

export async function update(id: string, dto: UpdateMenuDto): Promise<unknown> {
  try {
    const menu = await Menu.findByIdAndUpdate(id, dto, { new: true, runValidators: true });
    if (!menu) throw new AppError(404, 'Menú no encontrado');
    return menu.toJSON();
  } catch (err) {
    if (err instanceof AppError) throw err;
    rethrow(err);
  }
}

export async function remove(id: string): Promise<void> {
  try {
    const menu = await Menu.findByIdAndDelete(id);
    if (!menu) throw new AppError(404, 'Menú no encontrado');
  } catch (err) {
    if (err instanceof AppError) throw err;
    rethrow(err);
  }
}
