import { z } from 'zod';
import { EventTypeSchema } from '../enums/EventType.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.EventCreateManyLocationInput> = z
  .object({
    id: z.number().optional(),
    end: z.coerce.date().optional().nullable(),
    start: z.coerce.date(),
    orderId: z.number(),
    lastModified: z.coerce.date().optional(),
    type: z.lazy(() => EventTypeSchema),
  })
  .strict();

export const EventCreateManyLocationInputObjectSchema = Schema;
