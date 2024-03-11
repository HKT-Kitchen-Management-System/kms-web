import { z } from 'zod';
import { MealScalarWhereInputObjectSchema } from './MealScalarWhereInput.schema';
import { MealUpdateManyMutationInputObjectSchema } from './MealUpdateManyMutationInput.schema';
import { MealUncheckedUpdateManyWithoutItemsInputObjectSchema } from './MealUncheckedUpdateManyWithoutItemsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MealUpdateManyWithWhereWithoutMenusInput> = z
  .object({
    where: z.lazy(() => MealScalarWhereInputObjectSchema),
    data: z.union([
      z.lazy(() => MealUpdateManyMutationInputObjectSchema),
      z.lazy(() => MealUncheckedUpdateManyWithoutItemsInputObjectSchema),
    ]),
  })
  .strict();

export const MealUpdateManyWithWhereWithoutMenusInputObjectSchema = Schema;
