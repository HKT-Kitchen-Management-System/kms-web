import { z } from 'zod';
import { MealWhereInputObjectSchema } from './MealWhereInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MealListRelationFilter> = z
  .object({
    every: z.lazy(() => MealWhereInputObjectSchema).optional(),
    some: z.lazy(() => MealWhereInputObjectSchema).optional(),
    none: z.lazy(() => MealWhereInputObjectSchema).optional(),
  })
  .strict();

export const MealListRelationFilterObjectSchema = Schema;
