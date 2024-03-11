import { z } from 'zod';
import { UserCreateNestedManyWithoutMealsInputObjectSchema } from './UserCreateNestedManyWithoutMealsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MealCreateWithoutMenusInput> = z
  .object({
    description: z.string(),
    name: z.string(),
    quantity: z.number(),
    lastModified: z.coerce.date().optional(),
    picture: z.string(),
    mealArtists: z
      .lazy(() => UserCreateNestedManyWithoutMealsInputObjectSchema)
      .optional(),
  })
  .strict();

export const MealCreateWithoutMenusInputObjectSchema = Schema;
