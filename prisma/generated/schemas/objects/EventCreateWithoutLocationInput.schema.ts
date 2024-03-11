import { z } from 'zod';
import { EventTypeSchema } from '../enums/EventType.schema';
import { OrderCreateNestedManyWithoutEventInputObjectSchema } from './OrderCreateNestedManyWithoutEventInput.schema';
import { ShiftCreateNestedManyWithoutEventInputObjectSchema } from './ShiftCreateNestedManyWithoutEventInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.EventCreateWithoutLocationInput> = z
  .object({
    end: z.coerce.date().optional().nullable(),
    start: z.coerce.date(),
    lastModified: z.coerce.date().optional(),
    type: z.lazy(() => EventTypeSchema),
    orders: z
      .lazy(() => OrderCreateNestedManyWithoutEventInputObjectSchema)
      .optional(),
    shifts: z
      .lazy(() => ShiftCreateNestedManyWithoutEventInputObjectSchema)
      .optional(),
  })
  .strict();

export const EventCreateWithoutLocationInputObjectSchema = Schema;
