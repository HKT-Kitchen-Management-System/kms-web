import { z } from 'zod';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';
import { OrderUpdateWithoutRequestInputObjectSchema } from './OrderUpdateWithoutRequestInput.schema';
import { OrderUncheckedUpdateWithoutRequestInputObjectSchema } from './OrderUncheckedUpdateWithoutRequestInput.schema';
import { OrderCreateWithoutRequestInputObjectSchema } from './OrderCreateWithoutRequestInput.schema';
import { OrderUncheckedCreateWithoutRequestInputObjectSchema } from './OrderUncheckedCreateWithoutRequestInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUpsertWithWhereUniqueWithoutRequestInput> =
  z
    .object({
      where: z.lazy(() => OrderWhereUniqueInputObjectSchema),
      update: z.union([
        z.lazy(() => OrderUpdateWithoutRequestInputObjectSchema),
        z.lazy(() => OrderUncheckedUpdateWithoutRequestInputObjectSchema),
      ]),
      create: z.union([
        z.lazy(() => OrderCreateWithoutRequestInputObjectSchema),
        z.lazy(() => OrderUncheckedCreateWithoutRequestInputObjectSchema),
      ]),
    })
    .strict();

export const OrderUpsertWithWhereUniqueWithoutRequestInputObjectSchema = Schema;
