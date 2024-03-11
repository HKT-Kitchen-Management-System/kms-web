import { z } from 'zod';
import { OrderCreateWithoutRequestInputObjectSchema } from './OrderCreateWithoutRequestInput.schema';
import { OrderUncheckedCreateWithoutRequestInputObjectSchema } from './OrderUncheckedCreateWithoutRequestInput.schema';
import { OrderCreateOrConnectWithoutRequestInputObjectSchema } from './OrderCreateOrConnectWithoutRequestInput.schema';
import { OrderUpsertWithWhereUniqueWithoutRequestInputObjectSchema } from './OrderUpsertWithWhereUniqueWithoutRequestInput.schema';
import { OrderCreateManyRequestInputEnvelopeObjectSchema } from './OrderCreateManyRequestInputEnvelope.schema';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';
import { OrderUpdateWithWhereUniqueWithoutRequestInputObjectSchema } from './OrderUpdateWithWhereUniqueWithoutRequestInput.schema';
import { OrderUpdateManyWithWhereWithoutRequestInputObjectSchema } from './OrderUpdateManyWithWhereWithoutRequestInput.schema';
import { OrderScalarWhereInputObjectSchema } from './OrderScalarWhereInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUncheckedUpdateManyWithoutRequestNestedInput> =
  z
    .object({
      create: z
        .union([
          z.lazy(() => OrderCreateWithoutRequestInputObjectSchema),
          z.lazy(() => OrderCreateWithoutRequestInputObjectSchema).array(),
          z.lazy(() => OrderUncheckedCreateWithoutRequestInputObjectSchema),
          z
            .lazy(() => OrderUncheckedCreateWithoutRequestInputObjectSchema)
            .array(),
        ])
        .optional(),
      connectOrCreate: z
        .union([
          z.lazy(() => OrderCreateOrConnectWithoutRequestInputObjectSchema),
          z
            .lazy(() => OrderCreateOrConnectWithoutRequestInputObjectSchema)
            .array(),
        ])
        .optional(),
      upsert: z
        .union([
          z.lazy(
            () => OrderUpsertWithWhereUniqueWithoutRequestInputObjectSchema,
          ),
          z
            .lazy(
              () => OrderUpsertWithWhereUniqueWithoutRequestInputObjectSchema,
            )
            .array(),
        ])
        .optional(),
      createMany: z
        .lazy(() => OrderCreateManyRequestInputEnvelopeObjectSchema)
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
            () => OrderUpdateWithWhereUniqueWithoutRequestInputObjectSchema,
          ),
          z
            .lazy(
              () => OrderUpdateWithWhereUniqueWithoutRequestInputObjectSchema,
            )
            .array(),
        ])
        .optional(),
      updateMany: z
        .union([
          z.lazy(() => OrderUpdateManyWithWhereWithoutRequestInputObjectSchema),
          z
            .lazy(() => OrderUpdateManyWithWhereWithoutRequestInputObjectSchema)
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

export const OrderUncheckedUpdateManyWithoutRequestNestedInputObjectSchema =
  Schema;
