import { z } from 'zod';
import { OrderStatusSchema } from '../enums/OrderStatus.schema';
import { NestedEnumOrderStatusWithAggregatesFilterObjectSchema } from './NestedEnumOrderStatusWithAggregatesFilter.schema';
import { NestedIntFilterObjectSchema } from './NestedIntFilter.schema';
import { NestedEnumOrderStatusFilterObjectSchema } from './NestedEnumOrderStatusFilter.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.EnumOrderStatusWithAggregatesFilter> = z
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
        z.lazy(() => NestedEnumOrderStatusWithAggregatesFilterObjectSchema),
      ])
      .optional(),
    _count: z.lazy(() => NestedIntFilterObjectSchema).optional(),
    _min: z.lazy(() => NestedEnumOrderStatusFilterObjectSchema).optional(),
    _max: z.lazy(() => NestedEnumOrderStatusFilterObjectSchema).optional(),
  })
  .strict();

export const EnumOrderStatusWithAggregatesFilterObjectSchema = Schema;
