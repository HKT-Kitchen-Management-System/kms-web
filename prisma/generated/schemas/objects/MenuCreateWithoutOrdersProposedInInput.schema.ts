import { z } from 'zod';
import { MealCreateNestedManyWithoutMenusInputObjectSchema } from './MealCreateNestedManyWithoutMenusInput.schema';
import { RequestCreateNestedOneWithoutMenusInputObjectSchema } from './RequestCreateNestedOneWithoutMenusInput.schema';
import { OrderCreateNestedManyWithoutSelectedMenuInputObjectSchema } from './OrderCreateNestedManyWithoutSelectedMenuInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuCreateWithoutOrdersProposedInInput> = z
  .object({
    description: z.string(),
    name: z.string(),
    lowPrice: z.number(),
    highPrice: z.number(),
    price: z.number(),
    lastModified: z.coerce.date().optional(),
    items: z
      .lazy(() => MealCreateNestedManyWithoutMenusInputObjectSchema)
      .optional(),
    request: z
      .lazy(() => RequestCreateNestedOneWithoutMenusInputObjectSchema)
      .optional(),
    ordersSelectedIn: z
      .lazy(() => OrderCreateNestedManyWithoutSelectedMenuInputObjectSchema)
      .optional(),
  })
  .strict();

export const MenuCreateWithoutOrdersProposedInInputObjectSchema = Schema;
