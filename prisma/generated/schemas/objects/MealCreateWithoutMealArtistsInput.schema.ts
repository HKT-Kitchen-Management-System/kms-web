import { z } from 'zod';
import { MenuCreateNestedManyWithoutItemsInputObjectSchema } from './MenuCreateNestedManyWithoutItemsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MealCreateWithoutMealArtistsInput> = z
  .object({
    description: z.string(),
    name: z.string(),
    quantity: z.number(),
    lastModified: z.coerce.date().optional(),
    picture: z.string(),
    menus: z
      .lazy(() => MenuCreateNestedManyWithoutItemsInputObjectSchema)
      .optional(),
  })
  .strict();

export const MealCreateWithoutMealArtistsInputObjectSchema = Schema;
