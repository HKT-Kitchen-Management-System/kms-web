import { z } from 'zod';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MealSumAggregateInputType> = z
  .object({
    id: z.literal(true).optional(),
    quantity: z.literal(true).optional(),
  })
  .strict();

export const MealSumAggregateInputObjectSchema = Schema;
