import { z } from 'zod';
import { RequestCreateNestedOneWithoutMenusInputObjectSchema } from './RequestCreateNestedOneWithoutMenusInput.schema';
import { OrderCreateNestedManyWithoutSelectedMenuInputObjectSchema } from './OrderCreateNestedManyWithoutSelectedMenuInput.schema';
import { OrderCreateNestedManyWithoutMenuOptionsInputObjectSchema } from './OrderCreateNestedManyWithoutMenuOptionsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuCreateWithoutItemsInput> = z
  .object({
    description: z.string(),
    name: z.string(),
    lowPrice: z.number(),
    highPrice: z.number(),
    price: z.number(),
    lastModified: z.coerce.date().optional(),
    request: z
      .lazy(() => RequestCreateNestedOneWithoutMenusInputObjectSchema)
      .optional(),
    ordersSelectedIn: z
      .lazy(() => OrderCreateNestedManyWithoutSelectedMenuInputObjectSchema)
      .optional(),
    ordersProposedIn: z
      .lazy(() => OrderCreateNestedManyWithoutMenuOptionsInputObjectSchema)
      .optional(),
  })
  .strict();

export const MenuCreateWithoutItemsInputObjectSchema = Schema;
