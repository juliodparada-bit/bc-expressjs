import { Request, Response, NextFunction } from 'express';
import * as menuService from '../services/menu.service.js';
import { createMenuSchema, updateMenuSchema } from '../schemas/menu.schema.js';
import { AppError } from '../errors/AppError.js';

export async function getMenus(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const menus = await menuService.findAll();
    res.json({ data: menus, total: menus.length });
  } catch (err) {
    next(err);
  }
}

export async function getMenuById(req: Request<{ id: string }>, res: Response, next: NextFunction): Promise<void> {
  try {
    const menu = await menuService.findById(req.params.id);
    if (!menu) throw new AppError(404, 'Menu not found');
    res.json({ data: menu });
  } catch (err) {
    next(err);
  }
}

export async function createMenu(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    if (!req.user) throw new AppError(401, 'Not authenticated');
    const { body } = createMenuSchema.parse({ body: req.body });
    const menu = await menuService.create(body, req.user.sub);
    res.status(201).json({ message: 'Menu created', data: menu });
  } catch (err) {
    next(err);
  }
}

export async function updateMenu(req: Request<{ id: string }>, res: Response, next: NextFunction): Promise<void> {
  try {
    if (!req.user) throw new AppError(401, 'Not authenticated');
    const { body } = updateMenuSchema.parse({ body: req.body });
    const menu = await menuService.update(
      req.params.id,
      body,
      req.user.sub,
      req.user.role as string
    );
    if (!menu) throw new AppError(404, 'Menu not found');
    res.json({ message: 'Menu updated', data: menu });
  } catch (err) {
    if (err instanceof Error && err.message === 'FORBIDDEN') {
      next(new AppError(403, 'You can only update your own resources'));
      return;
    }
    next(err);
  }
}

export async function deleteMenu(req: Request<{ id: string }>, res: Response, next: NextFunction): Promise<void> {
  try {
    const menu = await menuService.remove(req.params.id);
    if (!menu) throw new AppError(404, 'Menu not found');
    res.json({ message: 'Menu deleted' });
  } catch (err) {
    next(err);
  }
}
