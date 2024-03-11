import { z } from 'zod';
import { SortOrderSchema } from '../enums/SortOrder.schema';
import { SortOrderInputObjectSchema } from './SortOrderInput.schema';
import { MenuCountOrderByAggregateInputObjectSchema } from './MenuCountOrderByAggregateInput.schema';
import { MenuAvgOrderByAggregateInputObjectSchema } from './MenuAvgOrderByAggregateInput.schema';
import { MenuMaxOrderByAggregateInputObjectSchema } from './MenuMaxOrderByAggregateInput.schema';
import { MenuMinOrderByAggregateInputObjectSchema } from './MenuMinOrderByAggregateInput.schema';
import { MenuSumOrderByAggregateInputObjectSchema } from './MenuSumOrderByAggregateInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuOrderByWithAggregationInput> = z
  .object({
    id: z.lazy(() => SortOrderSchema).optional(),
    description: z.lazy(() => SortOrderSchema).optional(),
    name: z.lazy(() => SortOrderSchema).optional(),
    lowPrice: z.lazy(() => SortOrderSchema).optional(),
    highPrice: z.lazy(() => SortOrderSchema).optional(),
    price: z.lazy(() => SortOrderSchema).optional(),
    requestId: z
      .union([
        z.lazy(() => SortOrderSchema),
        z.lazy(() => SortOrderInputObjectSchema),
      ])
      .optional(),
    lastModified: z.lazy(() => SortOrderSchema).optional(),
    _count: z.lazy(() => MenuCountOrderByAggregateInputObjectSchema).optional(),
    _avg: z.lazy(() => MenuAvgOrderByAggregateInputObjectSchema).optional(),
    _max: z.lazy(() => MenuMaxOrderByAggregateInputObjectSchema).optional(),
    _min: z.lazy(() => MenuMinOrderByAggregateInputObjectSchema).optional(),
    _sum: z.lazy(() => MenuSumOrderByAggregateInputObjectSchema).optional(),
  })
  .strict();

export const MenuOrderByWithAggregationInputObjectSchema = Schema;
