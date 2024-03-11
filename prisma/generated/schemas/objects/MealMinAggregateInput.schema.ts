import { z } from 'zod';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MealMinAggregateInputType> = z
  .object({
    id: z.literal(true).optional(),
    description: z.literal(true).optional(),
    name: z.literal(true).optional(),
    quantity: z.literal(true).optional(),
    lastModified: z.literal(true).optional(),
    picture: z.literal(true).optional(),
  })
  .strict();

export const MealMinAggregateInputObjectSchema = Schema;
