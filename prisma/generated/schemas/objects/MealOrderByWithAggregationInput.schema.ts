import { z } from 'zod';
import { SortOrderSchema } from '../enums/SortOrder.schema';
import { MealCountOrderByAggregateInputObjectSchema } from './MealCountOrderByAggregateInput.schema';
import { MealAvgOrderByAggregateInputObjectSchema } from './MealAvgOrderByAggregateInput.schema';
import { MealMaxOrderByAggregateInputObjectSchema } from './MealMaxOrderByAggregateInput.schema';
import { MealMinOrderByAggregateInputObjectSchema } from './MealMinOrderByAggregateInput.schema';
import { MealSumOrderByAggregateInputObjectSchema } from './MealSumOrderByAggregateInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MealOrderByWithAggregationInput> = z
  .object({
    id: z.lazy(() => SortOrderSchema).optional(),
    description: z.lazy(() => SortOrderSchema).optional(),
    name: z.lazy(() => SortOrderSchema).optional(),
    quantity: z.lazy(() => SortOrderSchema).optional(),
    lastModified: z.lazy(() => SortOrderSchema).optional(),
    picture: z.lazy(() => SortOrderSchema).optional(),
    _count: z.lazy(() => MealCountOrderByAggregateInputObjectSchema).optional(),
    _avg: z.lazy(() => MealAvgOrderByAggregateInputObjectSchema).optional(),
    _max: z.lazy(() => MealMaxOrderByAggregateInputObjectSchema).optional(),
    _min: z.lazy(() => MealMinOrderByAggregateInputObjectSchema).optional(),
    _sum: z.lazy(() => MealSumOrderByAggregateInputObjectSchema).optional(),
  })
  .strict();

export const MealOrderByWithAggregationInputObjectSchema = Schema;
