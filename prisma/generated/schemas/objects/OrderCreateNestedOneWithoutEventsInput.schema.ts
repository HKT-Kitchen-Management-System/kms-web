import { z } from 'zod';
import { OrderCreateWithoutEventsInputObjectSchema } from './OrderCreateWithoutEventsInput.schema';
import { OrderUncheckedCreateWithoutEventsInputObjectSchema } from './OrderUncheckedCreateWithoutEventsInput.schema';
import { OrderCreateOrConnectWithoutEventsInputObjectSchema } from './OrderCreateOrConnectWithoutEventsInput.schema';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderCreateNestedOneWithoutEventsInput> = z
  .object({
    create: z
      .union([
        z.lazy(() => OrderCreateWithoutEventsInputObjectSchema),
        z.lazy(() => OrderUncheckedCreateWithoutEventsInputObjectSchema),
      ])
      .optional(),
    connectOrCreate: z
      .lazy(() => OrderCreateOrConnectWithoutEventsInputObjectSchema)
      .optional(),
    connect: z.lazy(() => OrderWhereUniqueInputObjectSchema).optional(),
  })
  .strict();

export const OrderCreateNestedOneWithoutEventsInputObjectSchema = Schema;
