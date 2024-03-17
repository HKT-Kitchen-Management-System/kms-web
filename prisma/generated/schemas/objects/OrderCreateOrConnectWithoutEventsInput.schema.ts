import { z } from 'zod';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';
import { OrderCreateWithoutEventsInputObjectSchema } from './OrderCreateWithoutEventsInput.schema';
import { OrderUncheckedCreateWithoutEventsInputObjectSchema } from './OrderUncheckedCreateWithoutEventsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderCreateOrConnectWithoutEventsInput> = z
  .object({
    where: z.lazy(() => OrderWhereUniqueInputObjectSchema),
    create: z.union([
      z.lazy(() => OrderCreateWithoutEventsInputObjectSchema),
      z.lazy(() => OrderUncheckedCreateWithoutEventsInputObjectSchema),
    ]),
  })
  .strict();

export const OrderCreateOrConnectWithoutEventsInputObjectSchema = Schema;
