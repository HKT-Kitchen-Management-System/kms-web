import { z } from 'zod';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftSumAggregateInputType> = z
  .object({
    id: z.literal(true).optional(),
    maxResponseTime: z.literal(true).optional(),
    orderId: z.literal(true).optional(),
    eventId: z.literal(true).optional(),
    mealArtistId: z.literal(true).optional(),
    requestId: z.literal(true).optional(),
  })
  .strict();

export const ShiftSumAggregateInputObjectSchema = Schema;
