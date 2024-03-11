import { z } from 'zod';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.NotificationCountAggregateInputType> = z
  .object({
    id: z.literal(true).optional(),
    message: z.literal(true).optional(),
    toId: z.literal(true).optional(),
    lastModified: z.literal(true).optional(),
    _all: z.literal(true).optional(),
  })
  .strict();

export const NotificationCountAggregateInputObjectSchema = Schema;
