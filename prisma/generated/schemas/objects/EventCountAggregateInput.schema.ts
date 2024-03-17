import { z } from 'zod';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.EventCountAggregateInputType> = z
  .object({
    id: z.literal(true).optional(),
    end: z.literal(true).optional(),
    locationId: z.literal(true).optional(),
    start: z.literal(true).optional(),
    orderId: z.literal(true).optional(),
    lastModified: z.literal(true).optional(),
    type: z.literal(true).optional(),
    _all: z.literal(true).optional(),
  })
  .strict();

export const EventCountAggregateInputObjectSchema = Schema;
