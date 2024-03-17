import { z } from 'zod';
import { SortOrderSchema } from '../enums/SortOrder.schema';
import { ShiftCountOrderByAggregateInputObjectSchema } from './ShiftCountOrderByAggregateInput.schema';
import { ShiftAvgOrderByAggregateInputObjectSchema } from './ShiftAvgOrderByAggregateInput.schema';
import { ShiftMaxOrderByAggregateInputObjectSchema } from './ShiftMaxOrderByAggregateInput.schema';
import { ShiftMinOrderByAggregateInputObjectSchema } from './ShiftMinOrderByAggregateInput.schema';
import { ShiftSumOrderByAggregateInputObjectSchema } from './ShiftSumOrderByAggregateInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftOrderByWithAggregationInput> = z
  .object({
    id: z.lazy(() => SortOrderSchema).optional(),
    maxResponseTime: z.lazy(() => SortOrderSchema).optional(),
    orderId: z.lazy(() => SortOrderSchema).optional(),
    eventId: z.lazy(() => SortOrderSchema).optional(),
    mealArtistId: z.lazy(() => SortOrderSchema).optional(),
    requestId: z.lazy(() => SortOrderSchema).optional(),
    lastModified: z.lazy(() => SortOrderSchema).optional(),
    _count: z
      .lazy(() => ShiftCountOrderByAggregateInputObjectSchema)
      .optional(),
    _avg: z.lazy(() => ShiftAvgOrderByAggregateInputObjectSchema).optional(),
    _max: z.lazy(() => ShiftMaxOrderByAggregateInputObjectSchema).optional(),
    _min: z.lazy(() => ShiftMinOrderByAggregateInputObjectSchema).optional(),
    _sum: z.lazy(() => ShiftSumOrderByAggregateInputObjectSchema).optional(),
  })
  .strict();

export const ShiftOrderByWithAggregationInputObjectSchema = Schema;
