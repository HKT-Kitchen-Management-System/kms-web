import { z } from 'zod';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';
import { OrderUpdateWithoutShiftsInputObjectSchema } from './OrderUpdateWithoutShiftsInput.schema';
import { OrderUncheckedUpdateWithoutShiftsInputObjectSchema } from './OrderUncheckedUpdateWithoutShiftsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUpdateWithWhereUniqueWithoutShiftsInput> = z
  .object({
    where: z.lazy(() => OrderWhereUniqueInputObjectSchema),
    data: z.union([
      z.lazy(() => OrderUpdateWithoutShiftsInputObjectSchema),
      z.lazy(() => OrderUncheckedUpdateWithoutShiftsInputObjectSchema),
    ]),
  })
  .strict();

export const OrderUpdateWithWhereUniqueWithoutShiftsInputObjectSchema = Schema;
