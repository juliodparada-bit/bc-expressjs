import { z } from 'zod';

export const createMenuSchema = z.object({
  body: z.object({
    name: z.string().min(2).max(200),
    sku: z.string().min(3).max(40),
    description: z.string().max(1000).optional(),
    category: z.enum(['entrada', 'ensalada', 'fuerte', 'postre', 'bebida']),
    price: z.number().positive(),
    portions: z.number().int().nonnegative(),
  }),
});

export const updateMenuSchema = z.object({
  body: z.object({
    name: z.string().min(2).max(200).optional(),
    sku: z.string().min(3).max(40).optional(),
    description: z.string().max(1000).optional(),
    category: z.enum(['entrada', 'ensalada', 'fuerte', 'postre', 'bebida']).optional(),
    price: z.number().positive().optional(),
    portions: z.number().int().nonnegative().optional(),
  }),
});

export const menuIdSchema = z.object({
  params: z.object({
    id: z.string().length(24, 'Invalid MongoDB ID'),
  }),
});
