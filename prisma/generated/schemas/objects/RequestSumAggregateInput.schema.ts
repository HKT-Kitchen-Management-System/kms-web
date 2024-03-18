import { z } from 'zod';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestSumAggregateInputType> = z
  .object({
    id: z.literal(true).optional(),
    orderId: z.literal(true).optional(),
  })
  .strict();

export const RequestSumAggregateInputObjectSchema = Schema;
