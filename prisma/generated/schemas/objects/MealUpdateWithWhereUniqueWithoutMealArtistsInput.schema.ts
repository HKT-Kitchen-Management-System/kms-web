import { z } from 'zod';
import { MealWhereUniqueInputObjectSchema } from './MealWhereUniqueInput.schema';
import { MealUpdateWithoutMealArtistsInputObjectSchema } from './MealUpdateWithoutMealArtistsInput.schema';
import { MealUncheckedUpdateWithoutMealArtistsInputObjectSchema } from './MealUncheckedUpdateWithoutMealArtistsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MealUpdateWithWhereUniqueWithoutMealArtistsInput> =
  z
    .object({
      where: z.lazy(() => MealWhereUniqueInputObjectSchema),
      data: z.union([
        z.lazy(() => MealUpdateWithoutMealArtistsInputObjectSchema),
        z.lazy(() => MealUncheckedUpdateWithoutMealArtistsInputObjectSchema),
      ]),
    })
    .strict();

export const MealUpdateWithWhereUniqueWithoutMealArtistsInputObjectSchema =
  Schema;
