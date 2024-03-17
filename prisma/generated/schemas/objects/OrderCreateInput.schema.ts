import { z } from 'zod';
import { OrderStatusSchema } from '../enums/OrderStatus.schema';
import { CustomerCreateNestedOneWithoutOrdersInputObjectSchema } from './CustomerCreateNestedOneWithoutOrdersInput.schema';
import { EventCreateNestedManyWithoutOrderInputObjectSchema } from './EventCreateNestedManyWithoutOrderInput.schema';
import { RequestCreateNestedManyWithoutOrderInputObjectSchema } from './RequestCreateNestedManyWithoutOrderInput.schema';
import { ShiftCreateNestedManyWithoutOrdersInputObjectSchema } from './ShiftCreateNestedManyWithoutOrdersInput.schema';
import { MenuCreateNestedOneWithoutOrdersSelectedInInputObjectSchema } from './MenuCreateNestedOneWithoutOrdersSelectedInInput.schema';
import { MenuCreateNestedManyWithoutOrdersProposedInInputObjectSchema } from './MenuCreateNestedManyWithoutOrdersProposedInInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderCreateInput> = z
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
    selectedMenu: z
      .lazy(() => MenuCreateNestedOneWithoutOrdersSelectedInInputObjectSchema)
      .optional(),
    menuOptions: z
      .lazy(() => MenuCreateNestedManyWithoutOrdersProposedInInputObjectSchema)
      .optional(),
  })
  .strict();

export const OrderCreateInputObjectSchema = Schema;
