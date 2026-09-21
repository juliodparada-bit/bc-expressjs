import { z } from 'zod';

const categoryEnum = z.enum(['entrada', 'ensalada', 'fuerte', 'postre', 'bebida']);

export const createMenuSchema = z.object({
  body: z.object({
    name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres').max(200),
    sku: z.string().min(3).max(40),
    description: z.string().max(1000).optional(),
    category: categoryEnum,
    price: z.coerce.number().positive(),
    portions: z.coerce.number().int().nonnegative(),
  }),
});

export const updateMenuSchema = z.object({
  body: z.object({
    name: z.string().min(2).max(200).optional(),
    sku: z.string().min(3).max(40).optional(),
    description: z.string().max(1000).optional(),
    category: categoryEnum.optional(),
    price: z.coerce.number().positive().optional(),
    portions: z.coerce.number().int().nonnegative().optional(),
  }),
});

export type CreateMenuInput = z.infer<typeof createMenuSchema>['body'];
export type UpdateMenuInput = z.infer<typeof updateMenuSchema>['body'];
