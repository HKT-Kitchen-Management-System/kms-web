import { z } from 'zod';
import { OrderStatusSchema } from '../enums/OrderStatus.schema';
import { ShiftUncheckedCreateNestedManyWithoutOrdersInputObjectSchema } from './ShiftUncheckedCreateNestedManyWithoutOrdersInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUncheckedCreateWithoutMenuOptionsInput> = z
  .object({
    id: z.number().optional(),
    numberOfPeople: z.number(),
    selectedMenuId: z.number().optional().nullable(),
    requestId: z.number().optional().nullable(),
    customerId: z.number(),
    eventId: z.number(),
    lastModified: z.coerce.date().optional(),
    status: z.lazy(() => OrderStatusSchema),
    message: z.string(),
    dietaryRequirements: z.string(),
    shifts: z
      .lazy(() => ShiftUncheckedCreateNestedManyWithoutOrdersInputObjectSchema)
      .optional(),
  })
  .strict();

export const OrderUncheckedCreateWithoutMenuOptionsInputObjectSchema = Schema;
