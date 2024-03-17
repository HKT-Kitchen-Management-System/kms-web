import { z } from 'zod';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftCreateManyRequestInput> = z
  .object({
    id: z.number().optional(),
    maxResponseTime: z.number(),
    orderId: z.number(),
    eventId: z.number(),
    mealArtistId: z.number(),
    lastModified: z.coerce.date().optional(),
  })
  .strict();

export const ShiftCreateManyRequestInputObjectSchema = Schema;
