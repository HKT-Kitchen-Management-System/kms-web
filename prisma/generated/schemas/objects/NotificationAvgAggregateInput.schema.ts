import { z } from 'zod';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.NotificationAvgAggregateInputType> = z
  .object({
    id: z.literal(true).optional(),
    toId: z.literal(true).optional(),
  })
  .strict();

export const NotificationAvgAggregateInputObjectSchema = Schema;
