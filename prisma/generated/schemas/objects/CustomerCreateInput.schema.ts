import { z } from 'zod';
import { OrderCreateNestedManyWithoutCustomerInputObjectSchema } from './OrderCreateNestedManyWithoutCustomerInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.CustomerCreateInput> = z
  .object({
    email: z.string(),
    name: z.string(),
    lastModified: z.coerce.date().optional(),
    orders: z
      .lazy(() => OrderCreateNestedManyWithoutCustomerInputObjectSchema)
      .optional(),
  })
  .strict();

export const CustomerCreateInputObjectSchema = Schema;
