import { Router } from 'express';
import * as store from '../store';
import type { CreateMenuDto, UpdateMenuDto } from '../types';

export const menusRouter = Router();

function isCreateMenuDto(body: unknown): body is CreateMenuDto {
  if (typeof body !== 'object' || body === null) {
    return false;
  }
  const data = body as Record<string, unknown>;
  return (
    typeof data['name'] === 'string' &&
    typeof data['description'] === 'string' &&
    typeof data['category'] === 'string' &&
    typeof data['price'] === 'number' &&
    typeof data['portions'] === 'number' &&
    typeof data['active'] === 'boolean'
  );
}

menusRouter.get('/', (_req, res) => {
  res.status(200).json(store.getAll());
});

menusRouter.get('/:id', (req, res) => {
  const id = Number(req.params['id']);
  const menu = store.getById(id);
  if (!menu) {
    res.status(404).json({ error: 'Not Found', message: `Menu ${id} not found` });
    return;
  }
  res.status(200).json(menu);
});

menusRouter.post('/', (req, res) => {
  if (!isCreateMenuDto(req.body)) {
    res.status(400).json({ error: 'Bad Request', message: 'Campos requeridos: name, description, category, price, portions, active' });
    return;
  }
  const created = store.create(req.body);
  res.status(201).json(created);
});

menusRouter.put('/:id', (req, res) => {
  const id = Number(req.params['id']);
  if (typeof req.body !== 'object' || req.body === null) {
    res.status(400).json({ error: 'Bad Request', message: 'Body inválido' });
    return;
  }
  const updated = store.update(id, req.body as UpdateMenuDto);
  if (!updated) {
    res.status(404).json({ error: 'Not Found', message: `Menu ${id} not found` });
    return;
  }
  res.status(200).json(updated);
});

menusRouter.delete('/:id', (req, res) => {
  const id = Number(req.params['id']);
  const removed = store.remove(id);
  if (!removed) {
    res.status(404).json({ error: 'Not Found', message: `Menu ${id} not found` });
    return;
  }
  res.status(204).send();
});
