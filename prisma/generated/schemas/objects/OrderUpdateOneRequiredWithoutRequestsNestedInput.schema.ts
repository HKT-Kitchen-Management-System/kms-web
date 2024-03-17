import { z } from 'zod';
import { OrderCreateWithoutRequestsInputObjectSchema } from './OrderCreateWithoutRequestsInput.schema';
import { OrderUncheckedCreateWithoutRequestsInputObjectSchema } from './OrderUncheckedCreateWithoutRequestsInput.schema';
import { OrderCreateOrConnectWithoutRequestsInputObjectSchema } from './OrderCreateOrConnectWithoutRequestsInput.schema';
import { OrderUpsertWithoutRequestsInputObjectSchema } from './OrderUpsertWithoutRequestsInput.schema';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';
import { OrderUpdateWithoutRequestsInputObjectSchema } from './OrderUpdateWithoutRequestsInput.schema';
import { OrderUncheckedUpdateWithoutRequestsInputObjectSchema } from './OrderUncheckedUpdateWithoutRequestsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUpdateOneRequiredWithoutRequestsNestedInput> =
  z
    .object({
      create: z
        .union([
          z.lazy(() => OrderCreateWithoutRequestsInputObjectSchema),
          z.lazy(() => OrderUncheckedCreateWithoutRequestsInputObjectSchema),
        ])
        .optional(),
      connectOrCreate: z
        .lazy(() => OrderCreateOrConnectWithoutRequestsInputObjectSchema)
        .optional(),
      upsert: z
        .lazy(() => OrderUpsertWithoutRequestsInputObjectSchema)
        .optional(),
      connect: z.lazy(() => OrderWhereUniqueInputObjectSchema).optional(),
      update: z
        .union([
          z.lazy(() => OrderUpdateWithoutRequestsInputObjectSchema),
          z.lazy(() => OrderUncheckedUpdateWithoutRequestsInputObjectSchema),
        ])
        .optional(),
    })
    .strict();

export const OrderUpdateOneRequiredWithoutRequestsNestedInputObjectSchema =
  Schema;
