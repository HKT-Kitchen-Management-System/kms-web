import { z } from 'zod';
import { OrderCreateWithoutShiftsInputObjectSchema } from './OrderCreateWithoutShiftsInput.schema';
import { OrderUncheckedCreateWithoutShiftsInputObjectSchema } from './OrderUncheckedCreateWithoutShiftsInput.schema';
import { OrderCreateOrConnectWithoutShiftsInputObjectSchema } from './OrderCreateOrConnectWithoutShiftsInput.schema';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUncheckedCreateNestedManyWithoutShiftsInput> =
  z
    .object({
      create: z
        .union([
          z.lazy(() => OrderCreateWithoutShiftsInputObjectSchema),
          z.lazy(() => OrderCreateWithoutShiftsInputObjectSchema).array(),
          z.lazy(() => OrderUncheckedCreateWithoutShiftsInputObjectSchema),
          z
            .lazy(() => OrderUncheckedCreateWithoutShiftsInputObjectSchema)
            .array(),
        ])
        .optional(),
      connectOrCreate: z
        .union([
          z.lazy(() => OrderCreateOrConnectWithoutShiftsInputObjectSchema),
          z
            .lazy(() => OrderCreateOrConnectWithoutShiftsInputObjectSchema)
            .array(),
        ])
        .optional(),
      connect: z
        .union([
          z.lazy(() => OrderWhereUniqueInputObjectSchema),
          z.lazy(() => OrderWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
    })
    .strict();

export const OrderUncheckedCreateNestedManyWithoutShiftsInputObjectSchema =
  Schema;
