import { z } from 'zod';
import { SortOrderSchema } from '../enums/SortOrder.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuAvgOrderByAggregateInput> = z
  .object({
    id: z.lazy(() => SortOrderSchema).optional(),
    lowPrice: z.lazy(() => SortOrderSchema).optional(),
    highPrice: z.lazy(() => SortOrderSchema).optional(),
    price: z.lazy(() => SortOrderSchema).optional(),
    requestId: z.lazy(() => SortOrderSchema).optional(),
  })
  .strict();

export const MenuAvgOrderByAggregateInputObjectSchema = Schema;
