import { z } from 'zod';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';
import { OrderUpdateWithoutShiftsInputObjectSchema } from './OrderUpdateWithoutShiftsInput.schema';
import { OrderUncheckedUpdateWithoutShiftsInputObjectSchema } from './OrderUncheckedUpdateWithoutShiftsInput.schema';
import { OrderCreateWithoutShiftsInputObjectSchema } from './OrderCreateWithoutShiftsInput.schema';
import { OrderUncheckedCreateWithoutShiftsInputObjectSchema } from './OrderUncheckedCreateWithoutShiftsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUpsertWithWhereUniqueWithoutShiftsInput> = z
  .object({
    where: z.lazy(() => OrderWhereUniqueInputObjectSchema),
    update: z.union([
      z.lazy(() => OrderUpdateWithoutShiftsInputObjectSchema),
      z.lazy(() => OrderUncheckedUpdateWithoutShiftsInputObjectSchema),
    ]),
    create: z.union([
      z.lazy(() => OrderCreateWithoutShiftsInputObjectSchema),
      z.lazy(() => OrderUncheckedCreateWithoutShiftsInputObjectSchema),
    ]),
  })
  .strict();

export const OrderUpsertWithWhereUniqueWithoutShiftsInputObjectSchema = Schema;
