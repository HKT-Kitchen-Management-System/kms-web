import { z } from 'zod';
import { OrderStatusSchema } from '../enums/OrderStatus.schema';
import { CustomerCreateNestedOneWithoutOrdersInputObjectSchema } from './CustomerCreateNestedOneWithoutOrdersInput.schema';
import { EventCreateNestedManyWithoutOrderInputObjectSchema } from './EventCreateNestedManyWithoutOrderInput.schema';
import { RequestCreateNestedManyWithoutOrderInputObjectSchema } from './RequestCreateNestedManyWithoutOrderInput.schema';
import { ShiftCreateNestedManyWithoutOrdersInputObjectSchema } from './ShiftCreateNestedManyWithoutOrdersInput.schema';
import { MenuCreateNestedManyWithoutOrdersProposedInInputObjectSchema } from './MenuCreateNestedManyWithoutOrdersProposedInInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderCreateWithoutSelectedMenuInput> = z
  .object({
    numberOfPeople: z.number(),
    eventId: z.number(),
    lastModified: z.coerce.date().optional(),
    status: z.lazy(() => OrderStatusSchema),
    message: z.string(),
    dietaryRequirements: z.string(),
    customer: z.lazy(
      () => CustomerCreateNestedOneWithoutOrdersInputObjectSchema,
    ),
    events: z
      .lazy(() => EventCreateNestedManyWithoutOrderInputObjectSchema)
      .optional(),
    requests: z
      .lazy(() => RequestCreateNestedManyWithoutOrderInputObjectSchema)
      .optional(),
    shifts: z
      .lazy(() => ShiftCreateNestedManyWithoutOrdersInputObjectSchema)
      .optional(),
    menuOptions: z
      .lazy(() => MenuCreateNestedManyWithoutOrdersProposedInInputObjectSchema)
      .optional(),
  })
  .strict();

export const OrderCreateWithoutSelectedMenuInputObjectSchema = Schema;
