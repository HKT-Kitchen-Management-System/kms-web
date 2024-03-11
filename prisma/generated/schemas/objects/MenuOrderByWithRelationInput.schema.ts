import { z } from 'zod';
import { SortOrderSchema } from '../enums/SortOrder.schema';
import { SortOrderInputObjectSchema } from './SortOrderInput.schema';
import { MealOrderByRelationAggregateInputObjectSchema } from './MealOrderByRelationAggregateInput.schema';
import { RequestOrderByWithRelationInputObjectSchema } from './RequestOrderByWithRelationInput.schema';
import { OrderOrderByRelationAggregateInputObjectSchema } from './OrderOrderByRelationAggregateInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuOrderByWithRelationInput> = z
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
    items: z
      .lazy(() => MealOrderByRelationAggregateInputObjectSchema)
      .optional(),
    request: z
      .lazy(() => RequestOrderByWithRelationInputObjectSchema)
      .optional(),
    ordersSelectedIn: z
      .lazy(() => OrderOrderByRelationAggregateInputObjectSchema)
      .optional(),
    ordersProposedIn: z
      .lazy(() => OrderOrderByRelationAggregateInputObjectSchema)
      .optional(),
  })
  .strict();

export const MenuOrderByWithRelationInputObjectSchema = Schema;
