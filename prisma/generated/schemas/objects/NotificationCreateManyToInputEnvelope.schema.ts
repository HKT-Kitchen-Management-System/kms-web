import { z } from 'zod';
import { NotificationCreateManyToInputObjectSchema } from './NotificationCreateManyToInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.NotificationCreateManyToInputEnvelope> = z
  .object({
    data: z.union([
      z.lazy(() => NotificationCreateManyToInputObjectSchema),
      z.lazy(() => NotificationCreateManyToInputObjectSchema).array(),
    ]),
    skipDuplicates: z.boolean().optional(),
  })
  .strict();

export const NotificationCreateManyToInputEnvelopeObjectSchema = Schema;
