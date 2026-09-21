import { Request, Response, NextFunction } from 'express';
import * as service from '../services/categories.service';
import { createCategorySchema, updateCategorySchema } from '../schemas/category.schema';
import { objectIdSchema } from '../schemas/menu.schema';
import { AppError } from '../errors/AppError';

export async function getAll(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const items = await service.getAll();
    res.json(items);
  } catch (err) {
    next(err);
  }
}

export async function getById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const parsed = objectIdSchema.safeParse(req.params['id']);
    if (!parsed.success) throw new AppError(400, 'ID inválido');
    const item = await service.getById(parsed.data);
    res.json(item);
  } catch (err) {
    next(err);
  }
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const parsed = createCategorySchema.safeParse(req.body);
    if (!parsed.success) throw new AppError(400, parsed.error.issues[0]?.message ?? 'Datos inválidos');
    const item = await service.createCategory(parsed.data);
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const parsedId = objectIdSchema.safeParse(req.params['id']);
    if (!parsedId.success) throw new AppError(400, 'ID inválido');
    const parsed = updateCategorySchema.safeParse(req.body);
    if (!parsed.success) throw new AppError(400, parsed.error.issues[0]?.message ?? 'Datos inválidos');
    const item = await service.updateCategory(parsedId.data, parsed.data);
    res.json(item);
  } catch (err) {
    next(err);
  }
}

export async function remove(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const parsed = objectIdSchema.safeParse(req.params['id']);
    if (!parsed.success) throw new AppError(400, 'ID inválido');
    await service.deleteCategory(parsed.data);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
