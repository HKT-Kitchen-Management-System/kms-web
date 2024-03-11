import { z } from 'zod';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MealAvgAggregateInputType> = z
  .object({
    id: z.literal(true).optional(),
    quantity: z.literal(true).optional(),
  })
  .strict();

export const MealAvgAggregateInputObjectSchema = Schema;
