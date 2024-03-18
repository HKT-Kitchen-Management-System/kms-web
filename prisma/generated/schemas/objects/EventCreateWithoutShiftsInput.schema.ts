import { z } from 'zod';
import { EventTypeSchema } from '../enums/EventType.schema';
import { LocationCreateNestedOneWithoutEventsInputObjectSchema } from './LocationCreateNestedOneWithoutEventsInput.schema';
import { OrderCreateNestedOneWithoutEventsInputObjectSchema } from './OrderCreateNestedOneWithoutEventsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.EventCreateWithoutShiftsInput> = z
  .object({
    end: z.coerce.date().optional().nullable(),
    start: z.coerce.date(),
    lastModified: z.coerce.date().optional(),
    type: z.lazy(() => EventTypeSchema),
    location: z
      .lazy(() => LocationCreateNestedOneWithoutEventsInputObjectSchema)
      .optional(),
    order: z.lazy(() => OrderCreateNestedOneWithoutEventsInputObjectSchema),
  })
  .strict();

export const EventCreateWithoutShiftsInputObjectSchema = Schema;
