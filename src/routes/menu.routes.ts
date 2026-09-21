import { Router } from 'express';
import { getMenus, getMenuById, createMenu, updateMenu, deleteMenu } from '../controllers/menu.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { requireRole } from '../middlewares/requireRole.js';

const router: Router = Router();

router.get('/', getMenus);
router.get('/:id', getMenuById);
router.post('/', authMiddleware, createMenu);
router.patch('/:id', authMiddleware, updateMenu);
router.delete('/:id', authMiddleware, requireRole('admin'), deleteMenu);

export default router;
