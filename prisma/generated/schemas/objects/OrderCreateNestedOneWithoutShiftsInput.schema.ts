import { z } from 'zod';
import { OrderCreateWithoutShiftsInputObjectSchema } from './OrderCreateWithoutShiftsInput.schema';
import { OrderUncheckedCreateWithoutShiftsInputObjectSchema } from './OrderUncheckedCreateWithoutShiftsInput.schema';
import { OrderCreateOrConnectWithoutShiftsInputObjectSchema } from './OrderCreateOrConnectWithoutShiftsInput.schema';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderCreateNestedOneWithoutShiftsInput> = z
  .object({
    create: z
      .union([
        z.lazy(() => OrderCreateWithoutShiftsInputObjectSchema),
        z.lazy(() => OrderUncheckedCreateWithoutShiftsInputObjectSchema),
      ])
      .optional(),
    connectOrCreate: z
      .lazy(() => OrderCreateOrConnectWithoutShiftsInputObjectSchema)
      .optional(),
    connect: z.lazy(() => OrderWhereUniqueInputObjectSchema).optional(),
  })
  .strict();

export const OrderCreateNestedOneWithoutShiftsInputObjectSchema = Schema;
