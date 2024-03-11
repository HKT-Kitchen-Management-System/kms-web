import { z } from 'zod';
import { OrderCreateWithoutMenuOptionsInputObjectSchema } from './OrderCreateWithoutMenuOptionsInput.schema';
import { OrderUncheckedCreateWithoutMenuOptionsInputObjectSchema } from './OrderUncheckedCreateWithoutMenuOptionsInput.schema';
import { OrderCreateOrConnectWithoutMenuOptionsInputObjectSchema } from './OrderCreateOrConnectWithoutMenuOptionsInput.schema';
import { OrderUpsertWithWhereUniqueWithoutMenuOptionsInputObjectSchema } from './OrderUpsertWithWhereUniqueWithoutMenuOptionsInput.schema';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';
import { OrderUpdateWithWhereUniqueWithoutMenuOptionsInputObjectSchema } from './OrderUpdateWithWhereUniqueWithoutMenuOptionsInput.schema';
import { OrderUpdateManyWithWhereWithoutMenuOptionsInputObjectSchema } from './OrderUpdateManyWithWhereWithoutMenuOptionsInput.schema';
import { OrderScalarWhereInputObjectSchema } from './OrderScalarWhereInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUncheckedUpdateManyWithoutMenuOptionsNestedInput> =
  z
    .object({
      create: z
        .union([
          z.lazy(() => OrderCreateWithoutMenuOptionsInputObjectSchema),
          z.lazy(() => OrderCreateWithoutMenuOptionsInputObjectSchema).array(),
          z.lazy(() => OrderUncheckedCreateWithoutMenuOptionsInputObjectSchema),
          z
            .lazy(() => OrderUncheckedCreateWithoutMenuOptionsInputObjectSchema)
            .array(),
        ])
        .optional(),
      connectOrCreate: z
        .union([
          z.lazy(() => OrderCreateOrConnectWithoutMenuOptionsInputObjectSchema),
          z
            .lazy(() => OrderCreateOrConnectWithoutMenuOptionsInputObjectSchema)
            .array(),
        ])
        .optional(),
      upsert: z
        .union([
          z.lazy(
            () => OrderUpsertWithWhereUniqueWithoutMenuOptionsInputObjectSchema,
          ),
          z
            .lazy(
              () =>
                OrderUpsertWithWhereUniqueWithoutMenuOptionsInputObjectSchema,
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
            () => OrderUpdateWithWhereUniqueWithoutMenuOptionsInputObjectSchema,
          ),
          z
            .lazy(
              () =>
                OrderUpdateWithWhereUniqueWithoutMenuOptionsInputObjectSchema,
            )
            .array(),
        ])
        .optional(),
      updateMany: z
        .union([
          z.lazy(
            () => OrderUpdateManyWithWhereWithoutMenuOptionsInputObjectSchema,
          ),
          z
            .lazy(
              () => OrderUpdateManyWithWhereWithoutMenuOptionsInputObjectSchema,
            )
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

export const OrderUncheckedUpdateManyWithoutMenuOptionsNestedInputObjectSchema =
  Schema;
