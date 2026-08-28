import { z } from 'zod';

export const createMenuSchema = z.object({
  name: z.string().min(1, 'name es obligatorio').trim(),
  description: z.string().min(1, 'description no puede estar vacío').trim(),
  category: z.enum(['entrada', 'ensalada', 'fuerte', 'postre', 'bebida'], {
    error: 'category debe ser entrada, ensalada, fuerte, postre o bebida',
  }),
  price: z.number().positive('price debe ser mayor a 0'),
  portions: z.number().int('portions debe ser entero').nonnegative('portions no puede ser negativo').default(0),
});

export const updateMenuSchema = createMenuSchema.partial();

export type CreateMenuDto = z.infer<typeof createMenuSchema>;
export type UpdateMenuDto = z.infer<typeof updateMenuSchema>;
