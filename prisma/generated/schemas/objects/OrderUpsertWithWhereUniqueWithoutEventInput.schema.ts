import { z } from 'zod';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';
import { OrderUpdateWithoutEventInputObjectSchema } from './OrderUpdateWithoutEventInput.schema';
import { OrderUncheckedUpdateWithoutEventInputObjectSchema } from './OrderUncheckedUpdateWithoutEventInput.schema';
import { OrderCreateWithoutEventInputObjectSchema } from './OrderCreateWithoutEventInput.schema';
import { OrderUncheckedCreateWithoutEventInputObjectSchema } from './OrderUncheckedCreateWithoutEventInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUpsertWithWhereUniqueWithoutEventInput> = z
  .object({
    where: z.lazy(() => OrderWhereUniqueInputObjectSchema),
    update: z.union([
      z.lazy(() => OrderUpdateWithoutEventInputObjectSchema),
      z.lazy(() => OrderUncheckedUpdateWithoutEventInputObjectSchema),
    ]),
    create: z.union([
      z.lazy(() => OrderCreateWithoutEventInputObjectSchema),
      z.lazy(() => OrderUncheckedCreateWithoutEventInputObjectSchema),
    ]),
  })
  .strict();

export const OrderUpsertWithWhereUniqueWithoutEventInputObjectSchema = Schema;
