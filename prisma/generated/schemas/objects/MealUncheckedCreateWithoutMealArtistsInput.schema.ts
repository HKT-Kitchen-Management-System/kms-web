import { z } from 'zod';
import { MenuUncheckedCreateNestedManyWithoutItemsInputObjectSchema } from './MenuUncheckedCreateNestedManyWithoutItemsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MealUncheckedCreateWithoutMealArtistsInput> = z
  .object({
    id: z.number().optional(),
    description: z.string(),
    name: z.string(),
    quantity: z.number(),
    lastModified: z.coerce.date().optional(),
    picture: z.string(),
    menus: z
      .lazy(() => MenuUncheckedCreateNestedManyWithoutItemsInputObjectSchema)
      .optional(),
  })
  .strict();

export const MealUncheckedCreateWithoutMealArtistsInputObjectSchema = Schema;
