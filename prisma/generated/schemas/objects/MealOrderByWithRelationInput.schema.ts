import { z } from 'zod';
import { SortOrderSchema } from '../enums/SortOrder.schema';
import { UserOrderByRelationAggregateInputObjectSchema } from './UserOrderByRelationAggregateInput.schema';
import { MenuOrderByRelationAggregateInputObjectSchema } from './MenuOrderByRelationAggregateInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MealOrderByWithRelationInput> = z
  .object({
    id: z.lazy(() => SortOrderSchema).optional(),
    description: z.lazy(() => SortOrderSchema).optional(),
    name: z.lazy(() => SortOrderSchema).optional(),
    quantity: z.lazy(() => SortOrderSchema).optional(),
    lastModified: z.lazy(() => SortOrderSchema).optional(),
    picture: z.lazy(() => SortOrderSchema).optional(),
    mealArtists: z
      .lazy(() => UserOrderByRelationAggregateInputObjectSchema)
      .optional(),
    menus: z
      .lazy(() => MenuOrderByRelationAggregateInputObjectSchema)
      .optional(),
  })
  .strict();

export const MealOrderByWithRelationInputObjectSchema = Schema;
