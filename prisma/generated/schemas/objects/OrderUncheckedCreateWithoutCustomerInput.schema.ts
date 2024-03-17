import { z } from 'zod';
import { OrderStatusSchema } from '../enums/OrderStatus.schema';
import { EventUncheckedCreateNestedManyWithoutOrderInputObjectSchema } from './EventUncheckedCreateNestedManyWithoutOrderInput.schema';
import { RequestUncheckedCreateNestedManyWithoutOrderInputObjectSchema } from './RequestUncheckedCreateNestedManyWithoutOrderInput.schema';
import { ShiftUncheckedCreateNestedManyWithoutOrdersInputObjectSchema } from './ShiftUncheckedCreateNestedManyWithoutOrdersInput.schema';
import { MenuUncheckedCreateNestedManyWithoutOrdersProposedInInputObjectSchema } from './MenuUncheckedCreateNestedManyWithoutOrdersProposedInInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUncheckedCreateWithoutCustomerInput> = z
  .object({
    id: z.number().optional(),
    numberOfPeople: z.number(),
    selectedMenuId: z.number().optional().nullable(),
    eventId: z.number(),
    lastModified: z.coerce.date().optional(),
    status: z.lazy(() => OrderStatusSchema),
    message: z.string(),
    dietaryRequirements: z.string(),
    events: z
      .lazy(() => EventUncheckedCreateNestedManyWithoutOrderInputObjectSchema)
      .optional(),
    requests: z
      .lazy(() => RequestUncheckedCreateNestedManyWithoutOrderInputObjectSchema)
      .optional(),
    shifts: z
      .lazy(() => ShiftUncheckedCreateNestedManyWithoutOrdersInputObjectSchema)
      .optional(),
    menuOptions: z
      .lazy(
        () =>
          MenuUncheckedCreateNestedManyWithoutOrdersProposedInInputObjectSchema,
      )
      .optional(),
  })
  .strict();

export const OrderUncheckedCreateWithoutCustomerInputObjectSchema = Schema;
