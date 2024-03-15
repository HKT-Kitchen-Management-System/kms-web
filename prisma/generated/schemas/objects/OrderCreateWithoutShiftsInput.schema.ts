import { z } from 'zod';
import { OrderStatusSchema } from '../enums/OrderStatus.schema';
import { CustomerCreateNestedOneWithoutOrdersInputObjectSchema } from './CustomerCreateNestedOneWithoutOrdersInput.schema';
import { EventCreateNestedOneWithoutOrdersInputObjectSchema } from './EventCreateNestedOneWithoutOrdersInput.schema';
import { RequestCreateNestedOneWithoutOrdersInputObjectSchema } from './RequestCreateNestedOneWithoutOrdersInput.schema';
import { MenuCreateNestedOneWithoutOrdersSelectedInInputObjectSchema } from './MenuCreateNestedOneWithoutOrdersSelectedInInput.schema';
import { MenuCreateNestedManyWithoutOrdersProposedInInputObjectSchema } from './MenuCreateNestedManyWithoutOrdersProposedInInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderCreateWithoutShiftsInput> = z
  .object({
    numberOfPeople: z.number(),
    lastModified: z.coerce.date().optional(),
    status: z.lazy(() => OrderStatusSchema),
    message: z.string(),
    dietaryRequirements: z.string(),
    customer: z.lazy(
      () => CustomerCreateNestedOneWithoutOrdersInputObjectSchema,
    ),
    event: z.lazy(() => EventCreateNestedOneWithoutOrdersInputObjectSchema),
    request: z
      .lazy(() => RequestCreateNestedOneWithoutOrdersInputObjectSchema)
      .optional(),
    selectedMenu: z
      .lazy(() => MenuCreateNestedOneWithoutOrdersSelectedInInputObjectSchema)
      .optional(),
    menuOptions: z
      .lazy(() => MenuCreateNestedManyWithoutOrdersProposedInInputObjectSchema)
      .optional(),
  })
  .strict();

export const OrderCreateWithoutShiftsInputObjectSchema = Schema;
