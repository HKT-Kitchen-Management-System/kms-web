import { z } from 'zod';
import { OrderCreateManyRequestInputObjectSchema } from './OrderCreateManyRequestInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderCreateManyRequestInputEnvelope> = z
  .object({
    data: z.union([
      z.lazy(() => OrderCreateManyRequestInputObjectSchema),
      z.lazy(() => OrderCreateManyRequestInputObjectSchema).array(),
    ]),
    skipDuplicates: z.boolean().optional(),
  })
  .strict();

export const OrderCreateManyRequestInputEnvelopeObjectSchema = Schema;
