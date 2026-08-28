import { z } from 'zod';

export const createMenuSchema = z.object({
  name: z.string().min(1).max(200).trim(),
  sku: z.string().min(3).max(40).trim(),
  description: z.string().min(1).max(500).trim(),
  price: z.number().positive('El precio debe ser mayor a 0'),
  portions: z.number().int().nonnegative(),
  active: z.boolean().default(true),
  categoryId: z.string().uuid(),
});

export const updateMenuSchema = createMenuSchema.partial();

export type CreateMenuDto = z.infer<typeof createMenuSchema>;
export type UpdateMenuDto = z.infer<typeof updateMenuSchema>;
