import { z } from 'zod';
import { MealCreateWithoutMealArtistsInputObjectSchema } from './MealCreateWithoutMealArtistsInput.schema';
import { MealUncheckedCreateWithoutMealArtistsInputObjectSchema } from './MealUncheckedCreateWithoutMealArtistsInput.schema';
import { MealCreateOrConnectWithoutMealArtistsInputObjectSchema } from './MealCreateOrConnectWithoutMealArtistsInput.schema';
import { MealWhereUniqueInputObjectSchema } from './MealWhereUniqueInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MealUncheckedCreateNestedManyWithoutMealArtistsInput> =
  z
    .object({
      create: z
        .union([
          z.lazy(() => MealCreateWithoutMealArtistsInputObjectSchema),
          z.lazy(() => MealCreateWithoutMealArtistsInputObjectSchema).array(),
          z.lazy(() => MealUncheckedCreateWithoutMealArtistsInputObjectSchema),
          z
            .lazy(() => MealUncheckedCreateWithoutMealArtistsInputObjectSchema)
            .array(),
        ])
        .optional(),
      connectOrCreate: z
        .union([
          z.lazy(() => MealCreateOrConnectWithoutMealArtistsInputObjectSchema),
          z
            .lazy(() => MealCreateOrConnectWithoutMealArtistsInputObjectSchema)
            .array(),
        ])
        .optional(),
      connect: z
        .union([
          z.lazy(() => MealWhereUniqueInputObjectSchema),
          z.lazy(() => MealWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
    })
    .strict();

export const MealUncheckedCreateNestedManyWithoutMealArtistsInputObjectSchema =
  Schema;
