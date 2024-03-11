import { z } from 'zod';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';
import { OrderCreateWithoutSelectedMenuInputObjectSchema } from './OrderCreateWithoutSelectedMenuInput.schema';
import { OrderUncheckedCreateWithoutSelectedMenuInputObjectSchema } from './OrderUncheckedCreateWithoutSelectedMenuInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderCreateOrConnectWithoutSelectedMenuInput> = z
  .object({
    where: z.lazy(() => OrderWhereUniqueInputObjectSchema),
    create: z.union([
      z.lazy(() => OrderCreateWithoutSelectedMenuInputObjectSchema),
      z.lazy(() => OrderUncheckedCreateWithoutSelectedMenuInputObjectSchema),
    ]),
  })
  .strict();

export const OrderCreateOrConnectWithoutSelectedMenuInputObjectSchema = Schema;
