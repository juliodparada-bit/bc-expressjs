import mongoose from 'mongoose';
import { MenuCategory } from '../models/category.model';
import { AppError } from '../errors/AppError';
import type { CreateCategoryDto, UpdateCategoryDto } from '../schemas/category.schema';

function rethrow(err: unknown): never {
  if (err instanceof mongoose.Error.CastError) {
    throw new AppError(400, 'ID inválido');
  }
  if (typeof err === 'object' && err !== null && 'code' in err && (err as { code: number }).code === 11000) {
    throw new AppError(409, 'Ya existe una categoría con ese nombre');
  }
  throw err;
}

export async function findAll(): Promise<unknown[]> {
  return MenuCategory.find().sort({ name: 1 }).lean();
}

export async function findById(id: string): Promise<unknown> {
  try {
    const category = await MenuCategory.findById(id).lean();
    if (!category) throw new AppError(404, 'Categoría no encontrada');
    return category;
  } catch (err) {
    if (err instanceof AppError) throw err;
    rethrow(err);
  }
}

export async function create(dto: CreateCategoryDto): Promise<unknown> {
  try {
    const category = await MenuCategory.create(dto);
    return category.toJSON();
  } catch (err) {
    rethrow(err);
  }
}

export async function update(id: string, dto: UpdateCategoryDto): Promise<unknown> {
  try {
    const category = await MenuCategory.findByIdAndUpdate(id, dto, { new: true, runValidators: true });
    if (!category) throw new AppError(404, 'Categoría no encontrada');
    return category.toJSON();
  } catch (err) {
    if (err instanceof AppError) throw err;
    rethrow(err);
  }
}

export async function remove(id: string): Promise<void> {
  try {
    const category = await MenuCategory.findByIdAndDelete(id);
    if (!category) throw new AppError(404, 'Categoría no encontrada');
  } catch (err) {
    if (err instanceof AppError) throw err;
    rethrow(err);
  }
}
