import { z } from 'zod';
import { OrderUpdateWithoutShiftsInputObjectSchema } from './OrderUpdateWithoutShiftsInput.schema';
import { OrderUncheckedUpdateWithoutShiftsInputObjectSchema } from './OrderUncheckedUpdateWithoutShiftsInput.schema';
import { OrderCreateWithoutShiftsInputObjectSchema } from './OrderCreateWithoutShiftsInput.schema';
import { OrderUncheckedCreateWithoutShiftsInputObjectSchema } from './OrderUncheckedCreateWithoutShiftsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUpsertWithoutShiftsInput> = z
  .object({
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

export const OrderUpsertWithoutShiftsInputObjectSchema = Schema;
