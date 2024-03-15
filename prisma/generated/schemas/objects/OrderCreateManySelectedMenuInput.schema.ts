import { z } from 'zod';
import { OrderStatusSchema } from '../enums/OrderStatus.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderCreateManySelectedMenuInput> = z
  .object({
    id: z.number().optional(),
    numberOfPeople: z.number(),
    requestId: z.number().optional().nullable(),
    customerId: z.number(),
    eventId: z.number(),
    lastModified: z.coerce.date().optional(),
    status: z.lazy(() => OrderStatusSchema),
    message: z.string(),
    dietaryRequirements: z.string(),
  })
  .strict();

export const OrderCreateManySelectedMenuInputObjectSchema = Schema;
