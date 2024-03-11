import { z } from 'zod';
import { EventTypeSchema } from '../enums/EventType.schema';
import { LocationCreateNestedOneWithoutEventsInputObjectSchema } from './LocationCreateNestedOneWithoutEventsInput.schema';
import { ShiftCreateNestedManyWithoutEventInputObjectSchema } from './ShiftCreateNestedManyWithoutEventInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.EventCreateWithoutOrdersInput> = z
  .object({
    end: z.coerce.date().optional().nullable(),
    start: z.coerce.date(),
    lastModified: z.coerce.date().optional(),
    type: z.lazy(() => EventTypeSchema),
    location: z
      .lazy(() => LocationCreateNestedOneWithoutEventsInputObjectSchema)
      .optional(),
    shifts: z
      .lazy(() => ShiftCreateNestedManyWithoutEventInputObjectSchema)
      .optional(),
  })
  .strict();

export const EventCreateWithoutOrdersInputObjectSchema = Schema;
