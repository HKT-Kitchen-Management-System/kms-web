import { z } from 'zod';
import { MealWhereUniqueInputObjectSchema } from './MealWhereUniqueInput.schema';
import { MealCreateWithoutMealArtistsInputObjectSchema } from './MealCreateWithoutMealArtistsInput.schema';
import { MealUncheckedCreateWithoutMealArtistsInputObjectSchema } from './MealUncheckedCreateWithoutMealArtistsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MealCreateOrConnectWithoutMealArtistsInput> = z
  .object({
    where: z.lazy(() => MealWhereUniqueInputObjectSchema),
    create: z.union([
      z.lazy(() => MealCreateWithoutMealArtistsInputObjectSchema),
      z.lazy(() => MealUncheckedCreateWithoutMealArtistsInputObjectSchema),
    ]),
  })
  .strict();

export const MealCreateOrConnectWithoutMealArtistsInputObjectSchema = Schema;
