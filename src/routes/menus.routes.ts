import { Router } from 'express';
import * as controller from '../controllers/menus.controller';

export const menusRouter = Router();

menusRouter.get('/', controller.getAll);
menusRouter.get('/:id', controller.getById);
menusRouter.post('/', controller.create);
menusRouter.put('/:id', controller.update);
menusRouter.delete('/:id', controller.remove);
