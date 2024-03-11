import { z } from 'zod';
import { OrderCreateWithoutSelectedMenuInputObjectSchema } from './OrderCreateWithoutSelectedMenuInput.schema';
import { OrderUncheckedCreateWithoutSelectedMenuInputObjectSchema } from './OrderUncheckedCreateWithoutSelectedMenuInput.schema';
import { OrderCreateOrConnectWithoutSelectedMenuInputObjectSchema } from './OrderCreateOrConnectWithoutSelectedMenuInput.schema';
import { OrderCreateManySelectedMenuInputEnvelopeObjectSchema } from './OrderCreateManySelectedMenuInputEnvelope.schema';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUncheckedCreateNestedManyWithoutSelectedMenuInput> =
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
      createMany: z
        .lazy(() => OrderCreateManySelectedMenuInputEnvelopeObjectSchema)
        .optional(),
      connect: z
        .union([
          z.lazy(() => OrderWhereUniqueInputObjectSchema),
          z.lazy(() => OrderWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
    })
    .strict();

export const OrderUncheckedCreateNestedManyWithoutSelectedMenuInputObjectSchema =
  Schema;
