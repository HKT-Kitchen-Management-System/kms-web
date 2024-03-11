import { z } from 'zod';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';
import { OrderUpdateWithoutMenuOptionsInputObjectSchema } from './OrderUpdateWithoutMenuOptionsInput.schema';
import { OrderUncheckedUpdateWithoutMenuOptionsInputObjectSchema } from './OrderUncheckedUpdateWithoutMenuOptionsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUpdateWithWhereUniqueWithoutMenuOptionsInput> =
  z
    .object({
      where: z.lazy(() => OrderWhereUniqueInputObjectSchema),
      data: z.union([
        z.lazy(() => OrderUpdateWithoutMenuOptionsInputObjectSchema),
        z.lazy(() => OrderUncheckedUpdateWithoutMenuOptionsInputObjectSchema),
      ]),
    })
    .strict();

export const OrderUpdateWithWhereUniqueWithoutMenuOptionsInputObjectSchema =
  Schema;
