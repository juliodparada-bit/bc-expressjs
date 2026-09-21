import { z } from 'zod';

export const createMenuSchema = z.object({
  body: z.object({
    name: z
      .string()
      .min(2, 'Name must be at least 2 characters')
      .max(200)
      .regex(/^[^<>]*$/, 'Name must not contain HTML characters'),
    sku: z.string().min(3).max(40).regex(/^[^<>]*$/),
    description: z
      .string()
      .max(1000)
      .regex(/^[^<>]*$/, 'Description must not contain HTML characters')
      .optional(),
    category: z.enum(['entrada', 'ensalada', 'fuerte', 'postre', 'bebida']),
    price: z.number().positive('Price must be positive'),
    portions: z.number().int().nonnegative(),
  }),
});

export const updateMenuSchema = z.object({
  body: z.object({
    name: z.string().min(2).max(200).regex(/^[^<>]*$/).optional(),
    sku: z.string().min(3).max(40).regex(/^[^<>]*$/).optional(),
    description: z.string().max(1000).regex(/^[^<>]*$/).optional(),
    category: z.enum(['entrada', 'ensalada', 'fuerte', 'postre', 'bebida']).optional(),
    price: z.number().positive().optional(),
    portions: z.number().int().nonnegative().optional(),
    active: z.boolean().optional(),
  }),
});

export type CreateMenuDto = z.infer<typeof createMenuSchema>['body'];
export type UpdateMenuDto = z.infer<typeof updateMenuSchema>['body'];
