import { z } from 'zod';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';
import { OrderUpdateWithoutRequestInputObjectSchema } from './OrderUpdateWithoutRequestInput.schema';
import { OrderUncheckedUpdateWithoutRequestInputObjectSchema } from './OrderUncheckedUpdateWithoutRequestInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUpdateWithWhereUniqueWithoutRequestInput> =
  z
    .object({
      where: z.lazy(() => OrderWhereUniqueInputObjectSchema),
      data: z.union([
        z.lazy(() => OrderUpdateWithoutRequestInputObjectSchema),
        z.lazy(() => OrderUncheckedUpdateWithoutRequestInputObjectSchema),
      ]),
    })
    .strict();

export const OrderUpdateWithWhereUniqueWithoutRequestInputObjectSchema = Schema;
