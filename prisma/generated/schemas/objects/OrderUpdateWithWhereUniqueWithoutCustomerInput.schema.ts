import { z } from 'zod';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';
import { OrderUpdateWithoutCustomerInputObjectSchema } from './OrderUpdateWithoutCustomerInput.schema';
import { OrderUncheckedUpdateWithoutCustomerInputObjectSchema } from './OrderUncheckedUpdateWithoutCustomerInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUpdateWithWhereUniqueWithoutCustomerInput> =
  z
    .object({
      where: z.lazy(() => OrderWhereUniqueInputObjectSchema),
      data: z.union([
        z.lazy(() => OrderUpdateWithoutCustomerInputObjectSchema),
        z.lazy(() => OrderUncheckedUpdateWithoutCustomerInputObjectSchema),
      ]),
    })
    .strict();

export const OrderUpdateWithWhereUniqueWithoutCustomerInputObjectSchema =
  Schema;
