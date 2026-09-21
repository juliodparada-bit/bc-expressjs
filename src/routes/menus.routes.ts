import { Router } from 'express';
import { authenticate, authorize } from '../middlewares/auth.middleware.js';
import {
  getAllHandler,
  getByIdHandler,
  createHandler,
  updateHandler,
  deleteHandler,
} from '../controllers/menus.controller.js';

export const menusRouter = Router();

menusRouter.get('/', getAllHandler);
menusRouter.get('/:id', getByIdHandler);
menusRouter.post('/', authenticate, createHandler);
menusRouter.put('/:id', authenticate, updateHandler);
menusRouter.delete('/:id', authenticate, authorize('admin'), deleteHandler);
