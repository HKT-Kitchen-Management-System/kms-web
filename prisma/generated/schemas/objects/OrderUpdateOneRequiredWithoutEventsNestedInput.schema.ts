import { z } from 'zod';
import { OrderCreateWithoutEventsInputObjectSchema } from './OrderCreateWithoutEventsInput.schema';
import { OrderUncheckedCreateWithoutEventsInputObjectSchema } from './OrderUncheckedCreateWithoutEventsInput.schema';
import { OrderCreateOrConnectWithoutEventsInputObjectSchema } from './OrderCreateOrConnectWithoutEventsInput.schema';
import { OrderUpsertWithoutEventsInputObjectSchema } from './OrderUpsertWithoutEventsInput.schema';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';
import { OrderUpdateWithoutEventsInputObjectSchema } from './OrderUpdateWithoutEventsInput.schema';
import { OrderUncheckedUpdateWithoutEventsInputObjectSchema } from './OrderUncheckedUpdateWithoutEventsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUpdateOneRequiredWithoutEventsNestedInput> =
  z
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
      upsert: z
        .lazy(() => OrderUpsertWithoutEventsInputObjectSchema)
        .optional(),
      connect: z.lazy(() => OrderWhereUniqueInputObjectSchema).optional(),
      update: z
        .union([
          z.lazy(() => OrderUpdateWithoutEventsInputObjectSchema),
          z.lazy(() => OrderUncheckedUpdateWithoutEventsInputObjectSchema),
        ])
        .optional(),
    })
    .strict();

export const OrderUpdateOneRequiredWithoutEventsNestedInputObjectSchema =
  Schema;
