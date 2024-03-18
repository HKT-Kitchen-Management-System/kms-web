import { z } from 'zod';
import { SortOrderSchema } from '../enums/SortOrder.schema';
import { RequestCountOrderByAggregateInputObjectSchema } from './RequestCountOrderByAggregateInput.schema';
import { RequestAvgOrderByAggregateInputObjectSchema } from './RequestAvgOrderByAggregateInput.schema';
import { RequestMaxOrderByAggregateInputObjectSchema } from './RequestMaxOrderByAggregateInput.schema';
import { RequestMinOrderByAggregateInputObjectSchema } from './RequestMinOrderByAggregateInput.schema';
import { RequestSumOrderByAggregateInputObjectSchema } from './RequestSumOrderByAggregateInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestOrderByWithAggregationInput> = z
  .object({
    id: z.lazy(() => SortOrderSchema).optional(),
    lastModified: z.lazy(() => SortOrderSchema).optional(),
    status: z.lazy(() => SortOrderSchema).optional(),
    orderId: z.lazy(() => SortOrderSchema).optional(),
    type: z.lazy(() => SortOrderSchema).optional(),
    _count: z
      .lazy(() => RequestCountOrderByAggregateInputObjectSchema)
      .optional(),
    _avg: z.lazy(() => RequestAvgOrderByAggregateInputObjectSchema).optional(),
    _max: z.lazy(() => RequestMaxOrderByAggregateInputObjectSchema).optional(),
    _min: z.lazy(() => RequestMinOrderByAggregateInputObjectSchema).optional(),
    _sum: z.lazy(() => RequestSumOrderByAggregateInputObjectSchema).optional(),
  })
  .strict();

export const RequestOrderByWithAggregationInputObjectSchema = Schema;
