import { z } from 'zod';
import { OrderCreateWithoutEventInputObjectSchema } from './OrderCreateWithoutEventInput.schema';
import { OrderUncheckedCreateWithoutEventInputObjectSchema } from './OrderUncheckedCreateWithoutEventInput.schema';
import { OrderCreateOrConnectWithoutEventInputObjectSchema } from './OrderCreateOrConnectWithoutEventInput.schema';
import { OrderCreateManyEventInputEnvelopeObjectSchema } from './OrderCreateManyEventInputEnvelope.schema';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUncheckedCreateNestedManyWithoutEventInput> =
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
      createMany: z
        .lazy(() => OrderCreateManyEventInputEnvelopeObjectSchema)
        .optional(),
      connect: z
        .union([
          z.lazy(() => OrderWhereUniqueInputObjectSchema),
          z.lazy(() => OrderWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
    })
    .strict();

export const OrderUncheckedCreateNestedManyWithoutEventInputObjectSchema =
  Schema;
