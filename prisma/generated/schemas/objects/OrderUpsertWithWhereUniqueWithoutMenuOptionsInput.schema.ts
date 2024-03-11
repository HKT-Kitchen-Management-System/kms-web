import { z } from 'zod';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';
import { OrderUpdateWithoutMenuOptionsInputObjectSchema } from './OrderUpdateWithoutMenuOptionsInput.schema';
import { OrderUncheckedUpdateWithoutMenuOptionsInputObjectSchema } from './OrderUncheckedUpdateWithoutMenuOptionsInput.schema';
import { OrderCreateWithoutMenuOptionsInputObjectSchema } from './OrderCreateWithoutMenuOptionsInput.schema';
import { OrderUncheckedCreateWithoutMenuOptionsInputObjectSchema } from './OrderUncheckedCreateWithoutMenuOptionsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUpsertWithWhereUniqueWithoutMenuOptionsInput> =
  z
    .object({
      where: z.lazy(() => OrderWhereUniqueInputObjectSchema),
      update: z.union([
        z.lazy(() => OrderUpdateWithoutMenuOptionsInputObjectSchema),
        z.lazy(() => OrderUncheckedUpdateWithoutMenuOptionsInputObjectSchema),
      ]),
      create: z.union([
        z.lazy(() => OrderCreateWithoutMenuOptionsInputObjectSchema),
        z.lazy(() => OrderUncheckedCreateWithoutMenuOptionsInputObjectSchema),
      ]),
    })
    .strict();

export const OrderUpsertWithWhereUniqueWithoutMenuOptionsInputObjectSchema =
  Schema;
