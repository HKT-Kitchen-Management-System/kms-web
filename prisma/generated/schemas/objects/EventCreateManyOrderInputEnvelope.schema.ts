import { z } from 'zod';
import { EventCreateManyOrderInputObjectSchema } from './EventCreateManyOrderInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.EventCreateManyOrderInputEnvelope> = z
  .object({
    data: z.union([
      z.lazy(() => EventCreateManyOrderInputObjectSchema),
      z.lazy(() => EventCreateManyOrderInputObjectSchema).array(),
    ]),
    skipDuplicates: z.boolean().optional(),
  })
  .strict();

export const EventCreateManyOrderInputEnvelopeObjectSchema = Schema;
