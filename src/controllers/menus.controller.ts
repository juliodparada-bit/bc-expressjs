import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import * as service from '../services/menus.service';
import { createMenuSchema, updateMenuSchema } from '../schemas/menus.schema';

const idSchema = z.string().uuid();

export async function getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const page = Math.max(1, Number(req.query['page']) || 1);
    const limit = Math.min(50, Math.max(1, Number(req.query['limit']) || 10));
    const result = await service.listMenus(page, limit);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function getById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const parsed = idSchema.safeParse(req.params['id']);
    if (!parsed.success) {
      res.status(400).json({ status: 'error', message: 'El id debe ser un UUID válido' });
      return;
    }
    const menu = await service.getMenu(parsed.data);
    res.json({ data: menu });
  } catch (err) {
    next(err);
  }
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const parsed = createMenuSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ status: 'error', message: parsed.error.issues[0]?.message ?? 'Datos inválidos' });
      return;
    }
    const menu = await service.createMenu(parsed.data);
    res.status(201).json({ data: menu });
  } catch (err) {
    next(err);
  }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const parsedId = idSchema.safeParse(req.params['id']);
    if (!parsedId.success) {
      res.status(400).json({ status: 'error', message: 'El id debe ser un UUID válido' });
      return;
    }
    const parsed = updateMenuSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ status: 'error', message: parsed.error.issues[0]?.message ?? 'Datos inválidos' });
      return;
    }
    const menu = await service.updateMenu(parsedId.data, parsed.data);
    res.json({ data: menu });
  } catch (err) {
    next(err);
  }
}

export async function remove(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const parsed = idSchema.safeParse(req.params['id']);
    if (!parsed.success) {
      res.status(400).json({ status: 'error', message: 'El id debe ser un UUID válido' });
      return;
    }
    await service.deleteMenu(parsed.data);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
