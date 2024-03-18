import { z } from 'zod';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestCountAggregateInputType> = z
  .object({
    id: z.literal(true).optional(),
    lastModified: z.literal(true).optional(),
    status: z.literal(true).optional(),
    orderId: z.literal(true).optional(),
    type: z.literal(true).optional(),
    _all: z.literal(true).optional(),
  })
  .strict();

export const RequestCountAggregateInputObjectSchema = Schema;
