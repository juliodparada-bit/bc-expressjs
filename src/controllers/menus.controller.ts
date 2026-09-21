import { Request, Response, NextFunction } from 'express';
import * as menusService from '../services/menus.service';
import { createMenuSchema, updateMenuSchema } from '../validators/menus.schema';
import { AppError } from '../errors/AppError';

export async function getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    if (!req.user) throw new AppError(401, 'No autenticado');
    const menus = await menusService.getAll(req.user.userId);
    res.json({ status: 'success', data: { menus } });
  } catch (err) {
    next(err);
  }
}

export async function getById(req: Request<{ id: string }>, res: Response, next: NextFunction): Promise<void> {
  try {
    const menu = await menusService.getById(req.params.id);
    res.json({ status: 'success', data: { menu } });
  } catch (err) {
    next(err);
  }
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    if (!req.user) throw new AppError(401, 'No autenticado');
    const { body } = createMenuSchema.parse({ body: req.body });
    const menu = await menusService.create(body, req.user.userId, req.file);
    res.status(201).json({ status: 'success', data: { menu } });
  } catch (err) {
    next(err);
  }
}

export async function update(req: Request<{ id: string }>, res: Response, next: NextFunction): Promise<void> {
  try {
    if (!req.user) throw new AppError(401, 'No autenticado');
    const { body } = updateMenuSchema.parse({ body: req.body });
    const menu = await menusService.update(req.params.id, req.user.userId, body);
    res.json({ status: 'success', data: { menu } });
  } catch (err) {
    next(err);
  }
}

export async function updateImage(req: Request<{ id: string }>, res: Response, next: NextFunction): Promise<void> {
  try {
    if (!req.user) throw new AppError(401, 'No autenticado');
    if (!req.file) throw new AppError(400, 'No se proporcionó ninguna imagen');
    const menu = await menusService.updateImage(req.params.id, req.user.userId, req.file);
    res.json({ status: 'success', data: { menu } });
  } catch (err) {
    next(err);
  }
}

export async function remove(req: Request<{ id: string }>, res: Response, next: NextFunction): Promise<void> {
  try {
    if (!req.user) throw new AppError(401, 'No autenticado');
    await menusService.remove(req.params.id, req.user.userId);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
