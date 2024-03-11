import { z } from 'zod';
import { MealScalarWhereInputObjectSchema } from './MealScalarWhereInput.schema';
import { MealUpdateManyMutationInputObjectSchema } from './MealUpdateManyMutationInput.schema';
import { MealUncheckedUpdateManyWithoutMealsInputObjectSchema } from './MealUncheckedUpdateManyWithoutMealsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MealUpdateManyWithWhereWithoutMealArtistsInput> =
  z
    .object({
      where: z.lazy(() => MealScalarWhereInputObjectSchema),
      data: z.union([
        z.lazy(() => MealUpdateManyMutationInputObjectSchema),
        z.lazy(() => MealUncheckedUpdateManyWithoutMealsInputObjectSchema),
      ]),
    })
    .strict();

export const MealUpdateManyWithWhereWithoutMealArtistsInputObjectSchema =
  Schema;
