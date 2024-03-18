import { z } from 'zod';
import { OrderUpdateWithoutRequestsInputObjectSchema } from './OrderUpdateWithoutRequestsInput.schema';
import { OrderUncheckedUpdateWithoutRequestsInputObjectSchema } from './OrderUncheckedUpdateWithoutRequestsInput.schema';
import { OrderCreateWithoutRequestsInputObjectSchema } from './OrderCreateWithoutRequestsInput.schema';
import { OrderUncheckedCreateWithoutRequestsInputObjectSchema } from './OrderUncheckedCreateWithoutRequestsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUpsertWithoutRequestsInput> = z
  .object({
    update: z.union([
      z.lazy(() => OrderUpdateWithoutRequestsInputObjectSchema),
      z.lazy(() => OrderUncheckedUpdateWithoutRequestsInputObjectSchema),
    ]),
    create: z.union([
      z.lazy(() => OrderCreateWithoutRequestsInputObjectSchema),
      z.lazy(() => OrderUncheckedCreateWithoutRequestsInputObjectSchema),
    ]),
  })
  .strict();

export const OrderUpsertWithoutRequestsInputObjectSchema = Schema;
