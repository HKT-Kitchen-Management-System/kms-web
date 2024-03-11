import { z } from 'zod';
import { OrderCreateWithoutEventInputObjectSchema } from './OrderCreateWithoutEventInput.schema';
import { OrderUncheckedCreateWithoutEventInputObjectSchema } from './OrderUncheckedCreateWithoutEventInput.schema';
import { OrderCreateOrConnectWithoutEventInputObjectSchema } from './OrderCreateOrConnectWithoutEventInput.schema';
import { OrderUpsertWithWhereUniqueWithoutEventInputObjectSchema } from './OrderUpsertWithWhereUniqueWithoutEventInput.schema';
import { OrderCreateManyEventInputEnvelopeObjectSchema } from './OrderCreateManyEventInputEnvelope.schema';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';
import { OrderUpdateWithWhereUniqueWithoutEventInputObjectSchema } from './OrderUpdateWithWhereUniqueWithoutEventInput.schema';
import { OrderUpdateManyWithWhereWithoutEventInputObjectSchema } from './OrderUpdateManyWithWhereWithoutEventInput.schema';
import { OrderScalarWhereInputObjectSchema } from './OrderScalarWhereInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUncheckedUpdateManyWithoutEventNestedInput> =
  z
    .object({
      create: z
        .union([
          z.lazy(() => OrderCreateWithoutEventInputObjectSchema),
          z.lazy(() => OrderCreateWithoutEventInputObjectSchema).array(),
          z.lazy(() => OrderUncheckedCreateWithoutEventInputObjectSchema),
          z
            .lazy(() => OrderUncheckedCreateWithoutEventInputObjectSchema)
            .array(),
        ])
        .optional(),
      connectOrCreate: z
        .union([
          z.lazy(() => OrderCreateOrConnectWithoutEventInputObjectSchema),
          z
            .lazy(() => OrderCreateOrConnectWithoutEventInputObjectSchema)
            .array(),
        ])
        .optional(),
      upsert: z
        .union([
          z.lazy(() => OrderUpsertWithWhereUniqueWithoutEventInputObjectSchema),
          z
            .lazy(() => OrderUpsertWithWhereUniqueWithoutEventInputObjectSchema)
            .array(),
        ])
        .optional(),
      createMany: z
        .lazy(() => OrderCreateManyEventInputEnvelopeObjectSchema)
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
          z.lazy(() => OrderUpdateWithWhereUniqueWithoutEventInputObjectSchema),
          z
            .lazy(() => OrderUpdateWithWhereUniqueWithoutEventInputObjectSchema)
            .array(),
        ])
        .optional(),
      updateMany: z
        .union([
          z.lazy(() => OrderUpdateManyWithWhereWithoutEventInputObjectSchema),
          z
            .lazy(() => OrderUpdateManyWithWhereWithoutEventInputObjectSchema)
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

export const OrderUncheckedUpdateManyWithoutEventNestedInputObjectSchema =
  Schema;
