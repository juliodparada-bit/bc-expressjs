import { z } from 'zod';

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

export const objectIdSchema = z.string().regex(objectIdRegex, 'ID inválido');

export const createMenuSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido').max(150),
  sku: z.string().min(3, 'El SKU es requerido').max(40),
  description: z.string().min(1).max(500),
  price: z.number().positive('El precio debe ser mayor a 0'),
  portions: z.number().int().nonnegative(),
  active: z.boolean().default(true),
  category: z.string().regex(objectIdRegex, 'ID de referencia inválido'),
});

export const updateMenuSchema = createMenuSchema.partial();

export type CreateMenuDto = z.infer<typeof createMenuSchema>;
export type UpdateMenuDto = z.infer<typeof updateMenuSchema>;
