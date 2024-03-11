import { z } from 'zod';
import { OrderStatusSchema } from '../enums/OrderStatus.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.NestedEnumOrderStatusFilter> = z
  .object({
    equals: z.lazy(() => OrderStatusSchema).optional(),
    in: z
      .union([
        z.lazy(() => OrderStatusSchema).array(),
        z.lazy(() => OrderStatusSchema),
      ])
      .optional(),
    notIn: z
      .union([
        z.lazy(() => OrderStatusSchema).array(),
        z.lazy(() => OrderStatusSchema),
      ])
      .optional(),
    not: z
      .union([
        z.lazy(() => OrderStatusSchema),
        z.lazy(() => NestedEnumOrderStatusFilterObjectSchema),
      ])
      .optional(),
  })
  .strict();

export const NestedEnumOrderStatusFilterObjectSchema = Schema;
