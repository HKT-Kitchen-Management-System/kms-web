import { z } from 'zod';
import { OrderUncheckedCreateNestedManyWithoutShiftsInputObjectSchema } from './OrderUncheckedCreateNestedManyWithoutShiftsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftUncheckedCreateInput> = z
  .object({
    id: z.number().optional(),
    maxResponseTime: z.number(),
    eventId: z.number(),
    mealArtistId: z.number(),
    requestId: z.number(),
    lastModified: z.coerce.date().optional(),
    orders: z
      .lazy(() => OrderUncheckedCreateNestedManyWithoutShiftsInputObjectSchema)
      .optional(),
  })
  .strict();

export const ShiftUncheckedCreateInputObjectSchema = Schema;
