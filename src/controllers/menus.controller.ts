import { Request, Response, NextFunction } from 'express';
import * as menusService from '../services/menus.service';
import { createMenuSchema, updateMenuSchema } from '../schemas/menu.schema';

export async function getAll(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const menus = await menusService.getAll();
    res.status(200).json(menus);
  } catch (err) {
    next(err);
  }
}

export async function getById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const menu = await menusService.getById(req.params['id'] as string);
    res.status(200).json(menu);
  } catch (err) {
    next(err);
  }
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const dto = createMenuSchema.parse(req.body);
    const userId = req.user!.sub;
    const menu = await menusService.create(dto, userId);
    res.status(201).json(menu);
  } catch (err) {
    next(err);
  }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const dto = updateMenuSchema.parse(req.body);
    const menu = await menusService.update(req.params['id'] as string, dto);
    res.status(200).json(menu);
  } catch (err) {
    next(err);
  }
}

export async function remove(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await menusService.remove(req.params['id'] as string);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
