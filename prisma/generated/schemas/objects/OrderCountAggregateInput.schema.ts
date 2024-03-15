import { z } from 'zod';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderCountAggregateInputType> = z
  .object({
    id: z.literal(true).optional(),
    numberOfPeople: z.literal(true).optional(),
    selectedMenuId: z.literal(true).optional(),
    requestId: z.literal(true).optional(),
    customerId: z.literal(true).optional(),
    eventId: z.literal(true).optional(),
    lastModified: z.literal(true).optional(),
    status: z.literal(true).optional(),
    message: z.literal(true).optional(),
    dietaryRequirements: z.literal(true).optional(),
    _all: z.literal(true).optional(),
  })
  .strict();

export const OrderCountAggregateInputObjectSchema = Schema;
