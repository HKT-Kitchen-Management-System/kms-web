import { z } from 'zod';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';
import { OrderUpdateWithoutSelectedMenuInputObjectSchema } from './OrderUpdateWithoutSelectedMenuInput.schema';
import { OrderUncheckedUpdateWithoutSelectedMenuInputObjectSchema } from './OrderUncheckedUpdateWithoutSelectedMenuInput.schema';
import { OrderCreateWithoutSelectedMenuInputObjectSchema } from './OrderCreateWithoutSelectedMenuInput.schema';
import { OrderUncheckedCreateWithoutSelectedMenuInputObjectSchema } from './OrderUncheckedCreateWithoutSelectedMenuInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUpsertWithWhereUniqueWithoutSelectedMenuInput> =
  z
    .object({
      where: z.lazy(() => OrderWhereUniqueInputObjectSchema),
      update: z.union([
        z.lazy(() => OrderUpdateWithoutSelectedMenuInputObjectSchema),
        z.lazy(() => OrderUncheckedUpdateWithoutSelectedMenuInputObjectSchema),
      ]),
      create: z.union([
        z.lazy(() => OrderCreateWithoutSelectedMenuInputObjectSchema),
        z.lazy(() => OrderUncheckedCreateWithoutSelectedMenuInputObjectSchema),
      ]),
    })
    .strict();

export const OrderUpsertWithWhereUniqueWithoutSelectedMenuInputObjectSchema =
  Schema;
