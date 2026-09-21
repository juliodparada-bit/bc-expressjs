import { Router } from 'express';
import * as menusController from '../controllers/menus.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router: Router = Router();

router.use(authMiddleware);

router.get('/', menusController.getAll);
router.get('/:id', menusController.getById);
router.post('/', menusController.create);
router.patch('/:id', menusController.update);
router.delete('/:id', menusController.remove);

export default router;
