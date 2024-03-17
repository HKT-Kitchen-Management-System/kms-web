import { z } from 'zod';
import { SortOrderSchema } from '../enums/SortOrder.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftCountOrderByAggregateInput> = z
  .object({
    id: z.lazy(() => SortOrderSchema).optional(),
    maxResponseTime: z.lazy(() => SortOrderSchema).optional(),
    orderId: z.lazy(() => SortOrderSchema).optional(),
    eventId: z.lazy(() => SortOrderSchema).optional(),
    mealArtistId: z.lazy(() => SortOrderSchema).optional(),
    requestId: z.lazy(() => SortOrderSchema).optional(),
    lastModified: z.lazy(() => SortOrderSchema).optional(),
  })
  .strict();

export const ShiftCountOrderByAggregateInputObjectSchema = Schema;
