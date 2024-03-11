import { z } from 'zod';
import { OrderCreateWithoutShiftsInputObjectSchema } from './OrderCreateWithoutShiftsInput.schema';
import { OrderUncheckedCreateWithoutShiftsInputObjectSchema } from './OrderUncheckedCreateWithoutShiftsInput.schema';
import { OrderCreateOrConnectWithoutShiftsInputObjectSchema } from './OrderCreateOrConnectWithoutShiftsInput.schema';
import { OrderUpsertWithWhereUniqueWithoutShiftsInputObjectSchema } from './OrderUpsertWithWhereUniqueWithoutShiftsInput.schema';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';
import { OrderUpdateWithWhereUniqueWithoutShiftsInputObjectSchema } from './OrderUpdateWithWhereUniqueWithoutShiftsInput.schema';
import { OrderUpdateManyWithWhereWithoutShiftsInputObjectSchema } from './OrderUpdateManyWithWhereWithoutShiftsInput.schema';
import { OrderScalarWhereInputObjectSchema } from './OrderScalarWhereInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUncheckedUpdateManyWithoutShiftsNestedInput> =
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
      upsert: z
        .union([
          z.lazy(
            () => OrderUpsertWithWhereUniqueWithoutShiftsInputObjectSchema,
          ),
          z
            .lazy(
              () => OrderUpsertWithWhereUniqueWithoutShiftsInputObjectSchema,
            )
            .array(),
        ])
        .optional(),
      set: z
        .union([
          z.lazy(() => OrderWhereUniqueInputObjectSchema),
          z.lazy(() => OrderWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      disconnect: z
        .union([
          z.lazy(() => OrderWhereUniqueInputObjectSchema),
          z.lazy(() => OrderWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      delete: z
        .union([
          z.lazy(() => OrderWhereUniqueInputObjectSchema),
          z.lazy(() => OrderWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      connect: z
        .union([
          z.lazy(() => OrderWhereUniqueInputObjectSchema),
          z.lazy(() => OrderWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      update: z
        .union([
          z.lazy(
            () => OrderUpdateWithWhereUniqueWithoutShiftsInputObjectSchema,
          ),
          z
            .lazy(
              () => OrderUpdateWithWhereUniqueWithoutShiftsInputObjectSchema,
            )
            .array(),
        ])
        .optional(),
      updateMany: z
        .union([
          z.lazy(() => OrderUpdateManyWithWhereWithoutShiftsInputObjectSchema),
          z
            .lazy(() => OrderUpdateManyWithWhereWithoutShiftsInputObjectSchema)
            .array(),
        ])
        .optional(),
      deleteMany: z
        .union([
          z.lazy(() => OrderScalarWhereInputObjectSchema),
          z.lazy(() => OrderScalarWhereInputObjectSchema).array(),
        ])
        .optional(),
    })
    .strict();

export const OrderUncheckedUpdateManyWithoutShiftsNestedInputObjectSchema =
  Schema;
