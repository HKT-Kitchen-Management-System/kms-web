import { z } from 'zod';
import { OrderCreateWithoutRequestInputObjectSchema } from './OrderCreateWithoutRequestInput.schema';
import { OrderUncheckedCreateWithoutRequestInputObjectSchema } from './OrderUncheckedCreateWithoutRequestInput.schema';
import { OrderCreateOrConnectWithoutRequestInputObjectSchema } from './OrderCreateOrConnectWithoutRequestInput.schema';
import { OrderCreateManyRequestInputEnvelopeObjectSchema } from './OrderCreateManyRequestInputEnvelope.schema';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUncheckedCreateNestedManyWithoutRequestInput> =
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
      createMany: z
        .lazy(() => OrderCreateManyRequestInputEnvelopeObjectSchema)
        .optional(),
      connect: z
        .union([
          z.lazy(() => OrderWhereUniqueInputObjectSchema),
          z.lazy(() => OrderWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
    })
    .strict();

export const OrderUncheckedCreateNestedManyWithoutRequestInputObjectSchema =
  Schema;
