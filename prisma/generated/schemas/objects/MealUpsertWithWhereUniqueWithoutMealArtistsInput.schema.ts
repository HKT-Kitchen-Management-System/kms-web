import { z } from 'zod';
import { MealWhereUniqueInputObjectSchema } from './MealWhereUniqueInput.schema';
import { MealUpdateWithoutMealArtistsInputObjectSchema } from './MealUpdateWithoutMealArtistsInput.schema';
import { MealUncheckedUpdateWithoutMealArtistsInputObjectSchema } from './MealUncheckedUpdateWithoutMealArtistsInput.schema';
import { MealCreateWithoutMealArtistsInputObjectSchema } from './MealCreateWithoutMealArtistsInput.schema';
import { MealUncheckedCreateWithoutMealArtistsInputObjectSchema } from './MealUncheckedCreateWithoutMealArtistsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MealUpsertWithWhereUniqueWithoutMealArtistsInput> =
  z
    .object({
      where: z.lazy(() => MealWhereUniqueInputObjectSchema),
      update: z.union([
        z.lazy(() => MealUpdateWithoutMealArtistsInputObjectSchema),
        z.lazy(() => MealUncheckedUpdateWithoutMealArtistsInputObjectSchema),
      ]),
      create: z.union([
        z.lazy(() => MealCreateWithoutMealArtistsInputObjectSchema),
        z.lazy(() => MealUncheckedCreateWithoutMealArtistsInputObjectSchema),
      ]),
    })
    .strict();

export const MealUpsertWithWhereUniqueWithoutMealArtistsInputObjectSchema =
  Schema;
