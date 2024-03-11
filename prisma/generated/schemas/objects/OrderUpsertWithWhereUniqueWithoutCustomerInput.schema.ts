import { z } from 'zod';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';
import { OrderUpdateWithoutCustomerInputObjectSchema } from './OrderUpdateWithoutCustomerInput.schema';
import { OrderUncheckedUpdateWithoutCustomerInputObjectSchema } from './OrderUncheckedUpdateWithoutCustomerInput.schema';
import { OrderCreateWithoutCustomerInputObjectSchema } from './OrderCreateWithoutCustomerInput.schema';
import { OrderUncheckedCreateWithoutCustomerInputObjectSchema } from './OrderUncheckedCreateWithoutCustomerInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUpsertWithWhereUniqueWithoutCustomerInput> =
  z
    .object({
      where: z.lazy(() => OrderWhereUniqueInputObjectSchema),
      update: z.union([
        z.lazy(() => OrderUpdateWithoutCustomerInputObjectSchema),
        z.lazy(() => OrderUncheckedUpdateWithoutCustomerInputObjectSchema),
      ]),
      create: z.union([
        z.lazy(() => OrderCreateWithoutCustomerInputObjectSchema),
        z.lazy(() => OrderUncheckedCreateWithoutCustomerInputObjectSchema),
      ]),
    })
    .strict();

export const OrderUpsertWithWhereUniqueWithoutCustomerInputObjectSchema =
  Schema;
