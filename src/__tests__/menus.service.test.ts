jest.mock('../repositories/menus.repository');

import * as menusRepo from '../repositories/menus.repository';
import * as menusService from '../services/menus.service';

const mockFindAll = menusRepo.findAllMenus as jest.MockedFunction<typeof menusRepo.findAllMenus>;
const mockFindById = menusRepo.findMenuById as jest.MockedFunction<typeof menusRepo.findMenuById>;
const mockFindBySku = menusRepo.findMenuBySku as jest.MockedFunction<typeof menusRepo.findMenuBySku>;
const mockCreate = menusRepo.createMenu as jest.MockedFunction<typeof menusRepo.createMenu>;
const mockUpdate = menusRepo.updateMenu as jest.MockedFunction<typeof menusRepo.updateMenu>;
const mockDelete = menusRepo.deleteMenu as jest.MockedFunction<typeof menusRepo.deleteMenu>;

const menuBase = {
  _id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
  name: 'Ceviche de camarón',
  sku: 'CAT-ENT-001',
  description: 'Camarón fresco',
  category: 'entrada',
  price: 18500,
  portions: 40,
  createdBy: 'user-id-abc',
  createdAt: new Date(),
  updatedAt: new Date(),
};

const createDto = {
  name: 'Ceviche de camarón',
  sku: 'CAT-ENT-001',
  description: 'Camarón fresco',
  category: 'entrada' as const,
  price: 18500,
  portions: 40,
};

describe('MenusService — Unit Tests', () => {
  describe('getAll()', () => {
    it('should return all menus', async () => {
      mockFindAll.mockResolvedValue([menuBase as never]);
      const result = await menusService.getAll();
      expect(result).toHaveLength(1);
      expect(result[0]?.sku).toBe('CAT-ENT-001');
    });

    it('should return empty array when no menus exist', async () => {
      mockFindAll.mockResolvedValue([]);
      const result = await menusService.getAll();
      expect(result).toEqual([]);
    });

    it('should pass createdBy filter to the repository', async () => {
      mockFindAll.mockResolvedValue([]);
      await menusService.getAll('user-id-abc');
      expect(mockFindAll).toHaveBeenCalledWith('user-id-abc');
    });
  });

  describe('getById()', () => {
    it('should return the menu when found', async () => {
      mockFindById.mockResolvedValue(menuBase as never);
      const result = await menusService.getById(menuBase._id);
      expect(result.sku).toBe('CAT-ENT-001');
    });

    it('should throw AppError 404 when menu does not exist', async () => {
      mockFindById.mockResolvedValue(null);
      await expect(menusService.getById(menuBase._id)).rejects.toMatchObject({ statusCode: 404 });
    });
  });

  describe('create()', () => {
    it('should create and return the new menu', async () => {
      mockFindBySku.mockResolvedValue(null);
      mockCreate.mockResolvedValue(menuBase as never);
      const result = await menusService.create(createDto, 'user-id-abc');
      expect(result.sku).toBe('CAT-ENT-001');
      expect(mockCreate).toHaveBeenCalledWith(createDto, 'user-id-abc');
    });

    it('should throw AppError 409 if SKU already exists', async () => {
      mockFindBySku.mockResolvedValue(menuBase as never);
      await expect(menusService.create(createDto, 'user-id-abc')).rejects.toMatchObject({ statusCode: 409 });
      expect(mockCreate).not.toHaveBeenCalled();
    });
  });

  describe('update()', () => {
    it('should update and return the menu when requester is the owner', async () => {
      mockFindById.mockResolvedValue(menuBase as never);
      mockUpdate.mockResolvedValue({ ...menuBase, price: 19000 } as never);
      const result = await menusService.update(menuBase._id, { price: 19000 }, 'user-id-abc', 'user');
      expect(result.price).toBe(19000);
    });

    it('should throw AppError 403 when requester is not the owner', async () => {
      mockFindById.mockResolvedValue(menuBase as never);
      await expect(
        menusService.update(menuBase._id, { price: 19000 }, 'other-user', 'user'),
      ).rejects.toMatchObject({ statusCode: 403 });
    });

    it('should throw AppError 404 when menu does not exist', async () => {
      mockFindById.mockResolvedValue(null);
      await expect(
        menusService.update(menuBase._id, { price: 19000 }, 'user-id-abc', 'user'),
      ).rejects.toMatchObject({ statusCode: 404 });
    });

    it('should update when requester is admin', async () => {
      mockFindById.mockResolvedValue(menuBase as never);
      mockUpdate.mockResolvedValue({ ...menuBase, price: 20000 } as never);
      const result = await menusService.update(menuBase._id, { price: 20000 }, 'admin-id', 'admin');
      expect(result.price).toBe(20000);
    });

    it('should throw AppError 404 if update returns null', async () => {
      mockFindById.mockResolvedValue(menuBase as never);
      mockUpdate.mockResolvedValue(null);
      await expect(
        menusService.update(menuBase._id, { price: 19000 }, 'user-id-abc', 'user'),
      ).rejects.toMatchObject({ statusCode: 404 });
    });
  });

  describe('remove()', () => {
    it('should delete the menu when requester is admin', async () => {
      mockFindById.mockResolvedValue(menuBase as never);
      mockDelete.mockResolvedValue(menuBase as never);
      await menusService.remove(menuBase._id, 'admin-id', 'admin');
      expect(mockDelete).toHaveBeenCalledWith(menuBase._id);
    });

    it('should throw AppError 403 when requester is not owner or admin', async () => {
      mockFindById.mockResolvedValue(menuBase as never);
      await expect(menusService.remove(menuBase._id, 'other-user', 'user')).rejects.toMatchObject({
        statusCode: 403,
      });
    });

    it('should throw AppError 404 when menu does not exist', async () => {
      mockFindById.mockResolvedValue(null);
      await expect(menusService.remove(menuBase._id, 'user-id-abc', 'user')).rejects.toMatchObject({
        statusCode: 404,
      });
    });
  });
});

export {};
