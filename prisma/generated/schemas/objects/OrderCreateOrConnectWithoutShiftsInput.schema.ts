import { z } from 'zod';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';
import { OrderCreateWithoutShiftsInputObjectSchema } from './OrderCreateWithoutShiftsInput.schema';
import { OrderUncheckedCreateWithoutShiftsInputObjectSchema } from './OrderUncheckedCreateWithoutShiftsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderCreateOrConnectWithoutShiftsInput> = z
  .object({
    where: z.lazy(() => OrderWhereUniqueInputObjectSchema),
    create: z.union([
      z.lazy(() => OrderCreateWithoutShiftsInputObjectSchema),
      z.lazy(() => OrderUncheckedCreateWithoutShiftsInputObjectSchema),
    ]),
  })
  .strict();

export const OrderCreateOrConnectWithoutShiftsInputObjectSchema = Schema;
