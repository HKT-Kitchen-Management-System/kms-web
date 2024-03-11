import { z } from 'zod';
import { MealUncheckedCreateNestedManyWithoutMenusInputObjectSchema } from './MealUncheckedCreateNestedManyWithoutMenusInput.schema';
import { OrderUncheckedCreateNestedManyWithoutMenuOptionsInputObjectSchema } from './OrderUncheckedCreateNestedManyWithoutMenuOptionsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuUncheckedCreateWithoutOrdersSelectedInInput> =
  z
    .object({
      id: z.number().optional(),
      description: z.string(),
      name: z.string(),
      lowPrice: z.number(),
      highPrice: z.number(),
      price: z.number(),
      requestId: z.number().optional().nullable(),
      lastModified: z.coerce.date().optional(),
      items: z
        .lazy(() => MealUncheckedCreateNestedManyWithoutMenusInputObjectSchema)
        .optional(),
      ordersProposedIn: z
        .lazy(
          () =>
            OrderUncheckedCreateNestedManyWithoutMenuOptionsInputObjectSchema,
        )
        .optional(),
    })
    .strict();

export const MenuUncheckedCreateWithoutOrdersSelectedInInputObjectSchema =
  Schema;
