import { z } from 'zod';
import { OrderCreateManyEventInputObjectSchema } from './OrderCreateManyEventInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderCreateManyEventInputEnvelope> = z
  .object({
    data: z.union([
      z.lazy(() => OrderCreateManyEventInputObjectSchema),
      z.lazy(() => OrderCreateManyEventInputObjectSchema).array(),
    ]),
    skipDuplicates: z.boolean().optional(),
  })
  .strict();

export const OrderCreateManyEventInputEnvelopeObjectSchema = Schema;
