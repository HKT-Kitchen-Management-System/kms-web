import { z } from 'zod';
import { UserUncheckedCreateNestedManyWithoutMealsInputObjectSchema } from './UserUncheckedCreateNestedManyWithoutMealsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MealUncheckedCreateWithoutMenusInput> = z
  .object({
    id: z.number().optional(),
    description: z.string(),
    name: z.string(),
    quantity: z.number(),
    lastModified: z.coerce.date().optional(),
    picture: z.string(),
    mealArtists: z
      .lazy(() => UserUncheckedCreateNestedManyWithoutMealsInputObjectSchema)
      .optional(),
  })
  .strict();

export const MealUncheckedCreateWithoutMenusInputObjectSchema = Schema;
