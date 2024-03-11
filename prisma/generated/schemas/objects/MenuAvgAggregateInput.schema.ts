import { z } from 'zod';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuAvgAggregateInputType> = z
  .object({
    id: z.literal(true).optional(),
    lowPrice: z.literal(true).optional(),
    highPrice: z.literal(true).optional(),
    price: z.literal(true).optional(),
    requestId: z.literal(true).optional(),
  })
  .strict();

export const MenuAvgAggregateInputObjectSchema = Schema;
