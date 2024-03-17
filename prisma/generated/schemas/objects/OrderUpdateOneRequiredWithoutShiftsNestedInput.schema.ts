import { z } from 'zod';
import { OrderCreateWithoutShiftsInputObjectSchema } from './OrderCreateWithoutShiftsInput.schema';
import { OrderUncheckedCreateWithoutShiftsInputObjectSchema } from './OrderUncheckedCreateWithoutShiftsInput.schema';
import { OrderCreateOrConnectWithoutShiftsInputObjectSchema } from './OrderCreateOrConnectWithoutShiftsInput.schema';
import { OrderUpsertWithoutShiftsInputObjectSchema } from './OrderUpsertWithoutShiftsInput.schema';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';
import { OrderUpdateWithoutShiftsInputObjectSchema } from './OrderUpdateWithoutShiftsInput.schema';
import { OrderUncheckedUpdateWithoutShiftsInputObjectSchema } from './OrderUncheckedUpdateWithoutShiftsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUpdateOneRequiredWithoutShiftsNestedInput> =
  z
    .object({
      create: z
        .union([
          z.lazy(() => OrderCreateWithoutShiftsInputObjectSchema),
          z.lazy(() => OrderUncheckedCreateWithoutShiftsInputObjectSchema),
        ])
        .optional(),
      connectOrCreate: z
        .lazy(() => OrderCreateOrConnectWithoutShiftsInputObjectSchema)
        .optional(),
      upsert: z
        .lazy(() => OrderUpsertWithoutShiftsInputObjectSchema)
        .optional(),
      connect: z.lazy(() => OrderWhereUniqueInputObjectSchema).optional(),
      update: z
        .union([
          z.lazy(() => OrderUpdateWithoutShiftsInputObjectSchema),
          z.lazy(() => OrderUncheckedUpdateWithoutShiftsInputObjectSchema),
        ])
        .optional(),
    })
    .strict();

export const OrderUpdateOneRequiredWithoutShiftsNestedInputObjectSchema =
  Schema;
