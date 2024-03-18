import { z } from 'zod';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftUncheckedCreateWithoutMealArtistInput> = z
  .object({
    id: z.number().optional(),
    maxResponseTime: z.number(),
    orderId: z.number(),
    eventId: z.number(),
    requestId: z.number(),
    lastModified: z.coerce.date().optional(),
  })
  .strict();

export const ShiftUncheckedCreateWithoutMealArtistInputObjectSchema = Schema;
