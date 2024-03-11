import { z } from 'zod';
import { OrderCreateWithoutCustomerInputObjectSchema } from './OrderCreateWithoutCustomerInput.schema';
import { OrderUncheckedCreateWithoutCustomerInputObjectSchema } from './OrderUncheckedCreateWithoutCustomerInput.schema';
import { OrderCreateOrConnectWithoutCustomerInputObjectSchema } from './OrderCreateOrConnectWithoutCustomerInput.schema';
import { OrderCreateManyCustomerInputEnvelopeObjectSchema } from './OrderCreateManyCustomerInputEnvelope.schema';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUncheckedCreateNestedManyWithoutCustomerInput> =
  z
    .object({
      create: z
        .union([
          z.lazy(() => OrderCreateWithoutCustomerInputObjectSchema),
          z.lazy(() => OrderCreateWithoutCustomerInputObjectSchema).array(),
          z.lazy(() => OrderUncheckedCreateWithoutCustomerInputObjectSchema),
          z
            .lazy(() => OrderUncheckedCreateWithoutCustomerInputObjectSchema)
            .array(),
        ])
        .optional(),
      connectOrCreate: z
        .union([
          z.lazy(() => OrderCreateOrConnectWithoutCustomerInputObjectSchema),
          z
            .lazy(() => OrderCreateOrConnectWithoutCustomerInputObjectSchema)
            .array(),
        ])
        .optional(),
      createMany: z
        .lazy(() => OrderCreateManyCustomerInputEnvelopeObjectSchema)
        .optional(),
      connect: z
        .union([
          z.lazy(() => OrderWhereUniqueInputObjectSchema),
          z.lazy(() => OrderWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
    })
    .strict();

export const OrderUncheckedCreateNestedManyWithoutCustomerInputObjectSchema =
  Schema;
