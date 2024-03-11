import { z } from 'zod';
import { OrderCreateManyCustomerInputObjectSchema } from './OrderCreateManyCustomerInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderCreateManyCustomerInputEnvelope> = z
  .object({
    data: z.union([
      z.lazy(() => OrderCreateManyCustomerInputObjectSchema),
      z.lazy(() => OrderCreateManyCustomerInputObjectSchema).array(),
    ]),
    skipDuplicates: z.boolean().optional(),
  })
  .strict();

export const OrderCreateManyCustomerInputEnvelopeObjectSchema = Schema;
