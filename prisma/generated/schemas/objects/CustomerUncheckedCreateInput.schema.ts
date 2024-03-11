import { z } from 'zod';
import { OrderUncheckedCreateNestedManyWithoutCustomerInputObjectSchema } from './OrderUncheckedCreateNestedManyWithoutCustomerInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.CustomerUncheckedCreateInput> = z
  .object({
    id: z.number().optional(),
    email: z.string(),
    name: z.string(),
    lastModified: z.coerce.date().optional(),
    orders: z
      .lazy(
        () => OrderUncheckedCreateNestedManyWithoutCustomerInputObjectSchema,
      )
      .optional(),
  })
  .strict();

export const CustomerUncheckedCreateInputObjectSchema = Schema;
