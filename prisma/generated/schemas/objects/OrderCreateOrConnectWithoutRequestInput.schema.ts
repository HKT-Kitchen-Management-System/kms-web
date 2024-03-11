import { z } from 'zod';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';
import { OrderCreateWithoutRequestInputObjectSchema } from './OrderCreateWithoutRequestInput.schema';
import { OrderUncheckedCreateWithoutRequestInputObjectSchema } from './OrderUncheckedCreateWithoutRequestInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderCreateOrConnectWithoutRequestInput> = z
  .object({
    where: z.lazy(() => OrderWhereUniqueInputObjectSchema),
    create: z.union([
      z.lazy(() => OrderCreateWithoutRequestInputObjectSchema),
      z.lazy(() => OrderUncheckedCreateWithoutRequestInputObjectSchema),
    ]),
  })
  .strict();

export const OrderCreateOrConnectWithoutRequestInputObjectSchema = Schema;
