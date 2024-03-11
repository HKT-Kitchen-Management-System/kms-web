import { z } from 'zod';
import { EventTypeSchema } from '../enums/EventType.schema';
import { ShiftUncheckedCreateNestedManyWithoutEventInputObjectSchema } from './ShiftUncheckedCreateNestedManyWithoutEventInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.EventUncheckedCreateWithoutOrdersInput> = z
  .object({
    id: z.number().optional(),
    end: z.coerce.date().optional().nullable(),
    locationId: z.number().optional().nullable(),
    start: z.coerce.date(),
    lastModified: z.coerce.date().optional(),
    type: z.lazy(() => EventTypeSchema),
    shifts: z
      .lazy(() => ShiftUncheckedCreateNestedManyWithoutEventInputObjectSchema)
      .optional(),
  })
  .strict();

export const EventUncheckedCreateWithoutOrdersInputObjectSchema = Schema;
