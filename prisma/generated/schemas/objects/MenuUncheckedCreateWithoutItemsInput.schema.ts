import { z } from 'zod';
import { OrderUncheckedCreateNestedManyWithoutSelectedMenuInputObjectSchema } from './OrderUncheckedCreateNestedManyWithoutSelectedMenuInput.schema';
import { OrderUncheckedCreateNestedManyWithoutMenuOptionsInputObjectSchema } from './OrderUncheckedCreateNestedManyWithoutMenuOptionsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuUncheckedCreateWithoutItemsInput> = z
  .object({
    id: z.number().optional(),
    description: z.string(),
    name: z.string(),
    lowPrice: z.number(),
    highPrice: z.number(),
    price: z.number(),
    requestId: z.number().optional().nullable(),
    lastModified: z.coerce.date().optional(),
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

export const MenuUncheckedCreateWithoutItemsInputObjectSchema = Schema;
