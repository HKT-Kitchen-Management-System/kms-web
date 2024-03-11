import { z } from 'zod';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';
import { OrderUpdateWithoutEventInputObjectSchema } from './OrderUpdateWithoutEventInput.schema';
import { OrderUncheckedUpdateWithoutEventInputObjectSchema } from './OrderUncheckedUpdateWithoutEventInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUpdateWithWhereUniqueWithoutEventInput> = z
  .object({
    where: z.lazy(() => OrderWhereUniqueInputObjectSchema),
    data: z.union([
      z.lazy(() => OrderUpdateWithoutEventInputObjectSchema),
      z.lazy(() => OrderUncheckedUpdateWithoutEventInputObjectSchema),
    ]),
  })
  .strict();

export const OrderUpdateWithWhereUniqueWithoutEventInputObjectSchema = Schema;
