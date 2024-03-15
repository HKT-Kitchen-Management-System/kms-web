import { z } from 'zod';
import { SortOrderSchema } from '../enums/SortOrder.schema';
import { SortOrderInputObjectSchema } from './SortOrderInput.schema';
import { CustomerOrderByWithRelationInputObjectSchema } from './CustomerOrderByWithRelationInput.schema';
import { EventOrderByWithRelationInputObjectSchema } from './EventOrderByWithRelationInput.schema';
import { RequestOrderByWithRelationInputObjectSchema } from './RequestOrderByWithRelationInput.schema';
import { ShiftOrderByRelationAggregateInputObjectSchema } from './ShiftOrderByRelationAggregateInput.schema';
import { MenuOrderByWithRelationInputObjectSchema } from './MenuOrderByWithRelationInput.schema';
import { MenuOrderByRelationAggregateInputObjectSchema } from './MenuOrderByRelationAggregateInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderOrderByWithRelationInput> = z
  .object({
    id: z.lazy(() => SortOrderSchema).optional(),
    numberOfPeople: z.lazy(() => SortOrderSchema).optional(),
    selectedMenuId: z
      .union([
        z.lazy(() => SortOrderSchema),
        z.lazy(() => SortOrderInputObjectSchema),
      ])
      .optional(),
    requestId: z
      .union([
        z.lazy(() => SortOrderSchema),
        z.lazy(() => SortOrderInputObjectSchema),
      ])
      .optional(),
    customerId: z.lazy(() => SortOrderSchema).optional(),
    eventId: z.lazy(() => SortOrderSchema).optional(),
    lastModified: z.lazy(() => SortOrderSchema).optional(),
    status: z.lazy(() => SortOrderSchema).optional(),
    message: z.lazy(() => SortOrderSchema).optional(),
    dietaryRequirements: z.lazy(() => SortOrderSchema).optional(),
    customer: z
      .lazy(() => CustomerOrderByWithRelationInputObjectSchema)
      .optional(),
    event: z.lazy(() => EventOrderByWithRelationInputObjectSchema).optional(),
    request: z
      .lazy(() => RequestOrderByWithRelationInputObjectSchema)
      .optional(),
    shifts: z
      .lazy(() => ShiftOrderByRelationAggregateInputObjectSchema)
      .optional(),
    selectedMenu: z
      .lazy(() => MenuOrderByWithRelationInputObjectSchema)
      .optional(),
    menuOptions: z
      .lazy(() => MenuOrderByRelationAggregateInputObjectSchema)
      .optional(),
  })
  .strict();

export const OrderOrderByWithRelationInputObjectSchema = Schema;
