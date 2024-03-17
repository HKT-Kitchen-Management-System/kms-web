import { z } from 'zod';
import { SortOrderSchema } from '../enums/SortOrder.schema';
import { EventOrderByWithRelationInputObjectSchema } from './EventOrderByWithRelationInput.schema';
import { UserOrderByWithRelationInputObjectSchema } from './UserOrderByWithRelationInput.schema';
import { OrderOrderByWithRelationInputObjectSchema } from './OrderOrderByWithRelationInput.schema';
import { RequestOrderByWithRelationInputObjectSchema } from './RequestOrderByWithRelationInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftOrderByWithRelationInput> = z
  .object({
    id: z.lazy(() => SortOrderSchema).optional(),
    maxResponseTime: z.lazy(() => SortOrderSchema).optional(),
    orderId: z.lazy(() => SortOrderSchema).optional(),
    eventId: z.lazy(() => SortOrderSchema).optional(),
    mealArtistId: z.lazy(() => SortOrderSchema).optional(),
    requestId: z.lazy(() => SortOrderSchema).optional(),
    lastModified: z.lazy(() => SortOrderSchema).optional(),
    event: z.lazy(() => EventOrderByWithRelationInputObjectSchema).optional(),
    mealArtist: z
      .lazy(() => UserOrderByWithRelationInputObjectSchema)
      .optional(),
    order: z.lazy(() => OrderOrderByWithRelationInputObjectSchema).optional(),
    request: z
      .lazy(() => RequestOrderByWithRelationInputObjectSchema)
      .optional(),
  })
  .strict();

export const ShiftOrderByWithRelationInputObjectSchema = Schema;
