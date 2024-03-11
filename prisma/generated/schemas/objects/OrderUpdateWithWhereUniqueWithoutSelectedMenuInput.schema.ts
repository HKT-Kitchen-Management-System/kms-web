import { z } from 'zod';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';
import { OrderUpdateWithoutSelectedMenuInputObjectSchema } from './OrderUpdateWithoutSelectedMenuInput.schema';
import { OrderUncheckedUpdateWithoutSelectedMenuInputObjectSchema } from './OrderUncheckedUpdateWithoutSelectedMenuInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUpdateWithWhereUniqueWithoutSelectedMenuInput> =
  z
    .object({
      where: z.lazy(() => OrderWhereUniqueInputObjectSchema),
      data: z.union([
        z.lazy(() => OrderUpdateWithoutSelectedMenuInputObjectSchema),
        z.lazy(() => OrderUncheckedUpdateWithoutSelectedMenuInputObjectSchema),
      ]),
    })
    .strict();

export const OrderUpdateWithWhereUniqueWithoutSelectedMenuInputObjectSchema =
  Schema;
