import { z } from 'zod';
import { OrderCreateManySelectedMenuInputObjectSchema } from './OrderCreateManySelectedMenuInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderCreateManySelectedMenuInputEnvelope> = z
  .object({
    data: z.union([
      z.lazy(() => OrderCreateManySelectedMenuInputObjectSchema),
      z.lazy(() => OrderCreateManySelectedMenuInputObjectSchema).array(),
    ]),
    skipDuplicates: z.boolean().optional(),
  })
  .strict();

export const OrderCreateManySelectedMenuInputEnvelopeObjectSchema = Schema;
