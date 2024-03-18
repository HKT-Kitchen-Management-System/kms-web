import { z } from 'zod';
import { OrderCreateWithoutRequestsInputObjectSchema } from './OrderCreateWithoutRequestsInput.schema';
import { OrderUncheckedCreateWithoutRequestsInputObjectSchema } from './OrderUncheckedCreateWithoutRequestsInput.schema';
import { OrderCreateOrConnectWithoutRequestsInputObjectSchema } from './OrderCreateOrConnectWithoutRequestsInput.schema';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderCreateNestedOneWithoutRequestsInput> = z
  .object({
    create: z
      .union([
        z.lazy(() => OrderCreateWithoutRequestsInputObjectSchema),
        z.lazy(() => OrderUncheckedCreateWithoutRequestsInputObjectSchema),
      ])
      .optional(),
    connectOrCreate: z
      .lazy(() => OrderCreateOrConnectWithoutRequestsInputObjectSchema)
      .optional(),
    connect: z.lazy(() => OrderWhereUniqueInputObjectSchema).optional(),
  })
  .strict();

export const OrderCreateNestedOneWithoutRequestsInputObjectSchema = Schema;
