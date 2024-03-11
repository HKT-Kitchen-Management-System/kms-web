import { z } from 'zod';
import { UserCreateNestedManyWithoutMealsInputObjectSchema } from './UserCreateNestedManyWithoutMealsInput.schema';
import { MenuCreateNestedManyWithoutItemsInputObjectSchema } from './MenuCreateNestedManyWithoutItemsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MealCreateInput> = z
  .object({
    description: z.string(),
    name: z.string(),
    quantity: z.number(),
    lastModified: z.coerce.date().optional(),
    picture: z.string(),
    mealArtists: z
      .lazy(() => UserCreateNestedManyWithoutMealsInputObjectSchema)
      .optional(),
    menus: z
      .lazy(() => MenuCreateNestedManyWithoutItemsInputObjectSchema)
      .optional(),
  })
  .strict();

export const MealCreateInputObjectSchema = Schema;
