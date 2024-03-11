import { z } from 'zod';
import { SortOrderSchema } from '../enums/SortOrder.schema';
import { OrderOrderByRelationAggregateInputObjectSchema } from './OrderOrderByRelationAggregateInput.schema';
import { ShiftOrderByRelationAggregateInputObjectSchema } from './ShiftOrderByRelationAggregateInput.schema';
import { MenuOrderByRelationAggregateInputObjectSchema } from './MenuOrderByRelationAggregateInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestOrderByWithRelationInput> = z
  .object({
    id: z.lazy(() => SortOrderSchema).optional(),
    lastModified: z.lazy(() => SortOrderSchema).optional(),
    status: z.lazy(() => SortOrderSchema).optional(),
    type: z.lazy(() => SortOrderSchema).optional(),
    orders: z
      .lazy(() => OrderOrderByRelationAggregateInputObjectSchema)
      .optional(),
    shifts: z
      .lazy(() => ShiftOrderByRelationAggregateInputObjectSchema)
      .optional(),
    menus: z
      .lazy(() => MenuOrderByRelationAggregateInputObjectSchema)
      .optional(),
  })
  .strict();

export const RequestOrderByWithRelationInputObjectSchema = Schema;
