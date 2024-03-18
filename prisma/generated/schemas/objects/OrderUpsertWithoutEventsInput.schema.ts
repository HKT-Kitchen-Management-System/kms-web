import { z } from 'zod';
import { OrderUpdateWithoutEventsInputObjectSchema } from './OrderUpdateWithoutEventsInput.schema';
import { OrderUncheckedUpdateWithoutEventsInputObjectSchema } from './OrderUncheckedUpdateWithoutEventsInput.schema';
import { OrderCreateWithoutEventsInputObjectSchema } from './OrderCreateWithoutEventsInput.schema';
import { OrderUncheckedCreateWithoutEventsInputObjectSchema } from './OrderUncheckedCreateWithoutEventsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUpsertWithoutEventsInput> = z
  .object({
    update: z.union([
      z.lazy(() => OrderUpdateWithoutEventsInputObjectSchema),
      z.lazy(() => OrderUncheckedUpdateWithoutEventsInputObjectSchema),
    ]),
    create: z.union([
      z.lazy(() => OrderCreateWithoutEventsInputObjectSchema),
      z.lazy(() => OrderUncheckedCreateWithoutEventsInputObjectSchema),
    ]),
  })
  .strict();

export const OrderUpsertWithoutEventsInputObjectSchema = Schema;
