import { z } from 'zod';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftUncheckedCreateWithoutOrdersInput> = z
  .object({
    id: z.number().optional(),
    maxResponseTime: z.number(),
    eventId: z.number(),
    mealArtistId: z.number(),
    requestId: z.number(),
    lastModified: z.coerce.date().optional(),
  })
  .strict();

export const ShiftUncheckedCreateWithoutOrdersInputObjectSchema = Schema;
