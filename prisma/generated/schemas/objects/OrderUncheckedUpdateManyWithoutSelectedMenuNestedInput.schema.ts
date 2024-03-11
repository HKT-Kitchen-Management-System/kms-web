import { z } from 'zod';
import { OrderCreateWithoutSelectedMenuInputObjectSchema } from './OrderCreateWithoutSelectedMenuInput.schema';
import { OrderUncheckedCreateWithoutSelectedMenuInputObjectSchema } from './OrderUncheckedCreateWithoutSelectedMenuInput.schema';
import { OrderCreateOrConnectWithoutSelectedMenuInputObjectSchema } from './OrderCreateOrConnectWithoutSelectedMenuInput.schema';
import { OrderUpsertWithWhereUniqueWithoutSelectedMenuInputObjectSchema } from './OrderUpsertWithWhereUniqueWithoutSelectedMenuInput.schema';
import { OrderCreateManySelectedMenuInputEnvelopeObjectSchema } from './OrderCreateManySelectedMenuInputEnvelope.schema';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';
import { OrderUpdateWithWhereUniqueWithoutSelectedMenuInputObjectSchema } from './OrderUpdateWithWhereUniqueWithoutSelectedMenuInput.schema';
import { OrderUpdateManyWithWhereWithoutSelectedMenuInputObjectSchema } from './OrderUpdateManyWithWhereWithoutSelectedMenuInput.schema';
import { OrderScalarWhereInputObjectSchema } from './OrderScalarWhereInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUncheckedUpdateManyWithoutSelectedMenuNestedInput> =
  z
    .object({
      create: z
        .union([
          z.lazy(() => OrderCreateWithoutSelectedMenuInputObjectSchema),
          z.lazy(() => OrderCreateWithoutSelectedMenuInputObjectSchema).array(),
          z.lazy(
            () => OrderUncheckedCreateWithoutSelectedMenuInputObjectSchema,
          ),
          z
            .lazy(
              () => OrderUncheckedCreateWithoutSelectedMenuInputObjectSchema,
            )
            .array(),
        ])
        .optional(),
      connectOrCreate: z
        .union([
          z.lazy(
            () => OrderCreateOrConnectWithoutSelectedMenuInputObjectSchema,
          ),
          z
            .lazy(
              () => OrderCreateOrConnectWithoutSelectedMenuInputObjectSchema,
            )
            .array(),
        ])
        .optional(),
      upsert: z
        .union([
          z.lazy(
            () =>
              OrderUpsertWithWhereUniqueWithoutSelectedMenuInputObjectSchema,
          ),
          z
            .lazy(
              () =>
                OrderUpsertWithWhereUniqueWithoutSelectedMenuInputObjectSchema,
            )
            .array(),
        ])
        .optional(),
      createMany: z
        .lazy(() => OrderCreateManySelectedMenuInputEnvelopeObjectSchema)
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
            () =>
              OrderUpdateWithWhereUniqueWithoutSelectedMenuInputObjectSchema,
          ),
          z
            .lazy(
              () =>
                OrderUpdateWithWhereUniqueWithoutSelectedMenuInputObjectSchema,
            )
            .array(),
        ])
        .optional(),
      updateMany: z
        .union([
          z.lazy(
            () => OrderUpdateManyWithWhereWithoutSelectedMenuInputObjectSchema,
          ),
          z
            .lazy(
              () =>
                OrderUpdateManyWithWhereWithoutSelectedMenuInputObjectSchema,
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

export const OrderUncheckedUpdateManyWithoutSelectedMenuNestedInputObjectSchema =
  Schema;
