import { z } from 'zod';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';
import { OrderCreateWithoutRequestsInputObjectSchema } from './OrderCreateWithoutRequestsInput.schema';
import { OrderUncheckedCreateWithoutRequestsInputObjectSchema } from './OrderUncheckedCreateWithoutRequestsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderCreateOrConnectWithoutRequestsInput> = z
  .object({
    where: z.lazy(() => OrderWhereUniqueInputObjectSchema),
    create: z.union([
      z.lazy(() => OrderCreateWithoutRequestsInputObjectSchema),
      z.lazy(() => OrderUncheckedCreateWithoutRequestsInputObjectSchema),
    ]),
  })
  .strict();

export const OrderCreateOrConnectWithoutRequestsInputObjectSchema = Schema;
