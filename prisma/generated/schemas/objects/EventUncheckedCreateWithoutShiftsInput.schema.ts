import { z } from 'zod';
import { EventTypeSchema } from '../enums/EventType.schema';
import { OrderUncheckedCreateNestedManyWithoutEventInputObjectSchema } from './OrderUncheckedCreateNestedManyWithoutEventInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.EventUncheckedCreateWithoutShiftsInput> = z
  .object({
    id: z.number().optional(),
    end: z.coerce.date().optional().nullable(),
    locationId: z.number().optional().nullable(),
    start: z.coerce.date(),
    lastModified: z.coerce.date().optional(),
    type: z.lazy(() => EventTypeSchema),
    orders: z
      .lazy(() => OrderUncheckedCreateNestedManyWithoutEventInputObjectSchema)
      .optional(),
  })
  .strict();

export const EventUncheckedCreateWithoutShiftsInputObjectSchema = Schema;
