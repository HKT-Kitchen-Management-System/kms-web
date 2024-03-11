import { z } from 'zod';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.LocationMaxAggregateInputType> = z
  .object({
    id: z.literal(true).optional(),
    description: z.literal(true).optional(),
    city: z.literal(true).optional(),
    postCode: z.literal(true).optional(),
    state: z.literal(true).optional(),
    street: z.literal(true).optional(),
    lat: z.literal(true).optional(),
    lng: z.literal(true).optional(),
    lastModified: z.literal(true).optional(),
  })
  .strict();

export const LocationMaxAggregateInputObjectSchema = Schema;
