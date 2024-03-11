import { z } from 'zod';
import { OrderCreateWithoutMenuOptionsInputObjectSchema } from './OrderCreateWithoutMenuOptionsInput.schema';
import { OrderUncheckedCreateWithoutMenuOptionsInputObjectSchema } from './OrderUncheckedCreateWithoutMenuOptionsInput.schema';
import { OrderCreateOrConnectWithoutMenuOptionsInputObjectSchema } from './OrderCreateOrConnectWithoutMenuOptionsInput.schema';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUncheckedCreateNestedManyWithoutMenuOptionsInput> =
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
      connect: z
        .union([
          z.lazy(() => OrderWhereUniqueInputObjectSchema),
          z.lazy(() => OrderWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
    })
    .strict();

export const OrderUncheckedCreateNestedManyWithoutMenuOptionsInputObjectSchema =
  Schema;
