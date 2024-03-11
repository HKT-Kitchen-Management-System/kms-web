import { z } from 'zod';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.CustomerSumAggregateInputType> = z
  .object({
    id: z.literal(true).optional(),
  })
  .strict();

export const CustomerSumAggregateInputObjectSchema = Schema;
