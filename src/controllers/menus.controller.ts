import type { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import * as menusService from '../services/menus.service.js';
import { createMenuSchema, updateMenuSchema, menuIdSchema } from '../validators/menus.schema.js';

export async function getAllHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const menus = await menusService.getAll();
    res.status(200).json({ data: menus, total: menus.length });
  } catch (err) {
    next(err);
  }
}

export async function getByIdHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { params } = menuIdSchema.parse({ params: req.params });
    const menu = await menusService.getById(params.id);
    res.status(200).json({ data: menu });
  } catch (err) {
    if (err instanceof ZodError) return next(err);
    next(err);
  }
}

export async function createHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { body } = createMenuSchema.parse({ body: req.body });
    const user = res.locals['user'] as { sub: string };
    const menu = await menusService.create(body, user.sub);
    res.status(201).json({ data: menu });
  } catch (err) {
    if (err instanceof ZodError) return next(err);
    next(err);
  }
}

export async function updateHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { params } = menuIdSchema.parse({ params: req.params });
    const { body } = updateMenuSchema.parse({ body: req.body });
    const user = res.locals['user'] as { sub: string; role: string };
    const menu = await menusService.update(params.id, body, user.sub, user.role);
    res.status(200).json({ data: menu });
  } catch (err) {
    if (err instanceof ZodError) return next(err);
    next(err);
  }
}

export async function deleteHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { params } = menuIdSchema.parse({ params: req.params });
    const user = res.locals['user'] as { sub: string; role: string };
    await menusService.remove(params.id, user.sub, user.role);
    res.status(204).send();
  } catch (err) {
    if (err instanceof ZodError) return next(err);
    next(err);
  }
}
