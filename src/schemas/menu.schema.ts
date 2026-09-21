import { z } from 'zod';

export const createMenuSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  sku: z.string().min(3).max(40),
  description: z.string().min(1),
  category: z.enum(['entrada', 'ensalada', 'fuerte', 'postre', 'bebida']),
  price: z.number().positive('El precio debe ser mayor a 0'),
  portions: z.number().int().nonnegative(),
  active: z.boolean().default(true),
});

export const updateMenuSchema = createMenuSchema.partial();

export type CreateMenuDto = z.infer<typeof createMenuSchema>;
export type UpdateMenuDto = z.infer<typeof updateMenuSchema>;
