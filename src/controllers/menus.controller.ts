import { Request, Response, NextFunction } from 'express';
import * as service from '../services/menus.service';
import { CreateMenuDto, UpdateMenuDto, ErrorResponse } from '../types';

export async function getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const page = Number(req.query['page']) || 1;
    const limit = Number(req.query['limit']) || 10;
    const result = await service.findAll({ page, limit });
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function getById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = Number(req.params['id']);
    const menu = await service.findById(id);
    if (!menu) {
      const response: ErrorResponse = {
        error: 'Not Found',
        message: `Menu ${id} not found`,
      };
      res.status(404).json(response);
      return;
    }
    res.json({ data: menu });
  } catch (err) {
    next(err);
  }
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const dto = req.body as CreateMenuDto;
    const menu = await service.create(dto);
    res.status(201).json({ data: menu });
  } catch (err) {
    next(err);
  }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = Number(req.params['id']);
    const dto = req.body as UpdateMenuDto;
    const updated = await service.update(id, dto);
    if (!updated) {
      const response: ErrorResponse = {
        error: 'Not Found',
        message: `Menu ${id} not found`,
      };
      res.status(404).json(response);
      return;
    }
    res.json({ data: updated });
  } catch (err) {
    next(err);
  }
}

export async function remove(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = Number(req.params['id']);
    const deleted = await service.remove(id);
    if (!deleted) {
      const response: ErrorResponse = {
        error: 'Not Found',
        message: `Menu ${id} not found`,
      };
      res.status(404).json(response);
      return;
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
