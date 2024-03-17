import { z } from 'zod';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftUncheckedCreateWithoutRequestInput> = z
  .object({
    id: z.number().optional(),
    maxResponseTime: z.number(),
    orderId: z.number(),
    eventId: z.number(),
    mealArtistId: z.number(),
    lastModified: z.coerce.date().optional(),
  })
  .strict();

export const ShiftUncheckedCreateWithoutRequestInputObjectSchema = Schema;
