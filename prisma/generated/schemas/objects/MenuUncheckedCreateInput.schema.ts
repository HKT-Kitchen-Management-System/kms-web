import { z } from 'zod';
import { MealUncheckedCreateNestedManyWithoutMenusInputObjectSchema } from './MealUncheckedCreateNestedManyWithoutMenusInput.schema';
import { OrderUncheckedCreateNestedManyWithoutSelectedMenuInputObjectSchema } from './OrderUncheckedCreateNestedManyWithoutSelectedMenuInput.schema';
import { OrderUncheckedCreateNestedManyWithoutMenuOptionsInputObjectSchema } from './OrderUncheckedCreateNestedManyWithoutMenuOptionsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuUncheckedCreateInput> = z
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
    ordersSelectedIn: z
      .lazy(
        () =>
          OrderUncheckedCreateNestedManyWithoutSelectedMenuInputObjectSchema,
      )
      .optional(),
    ordersProposedIn: z
      .lazy(
        () => OrderUncheckedCreateNestedManyWithoutMenuOptionsInputObjectSchema,
      )
      .optional(),
  })
  .strict();

export const MenuUncheckedCreateInputObjectSchema = Schema;
