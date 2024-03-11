import { z } from 'zod';
import { MealWhereUniqueInputObjectSchema } from './MealWhereUniqueInput.schema';
import { MealUpdateWithoutMenusInputObjectSchema } from './MealUpdateWithoutMenusInput.schema';
import { MealUncheckedUpdateWithoutMenusInputObjectSchema } from './MealUncheckedUpdateWithoutMenusInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MealUpdateWithWhereUniqueWithoutMenusInput> = z
  .object({
    where: z.lazy(() => MealWhereUniqueInputObjectSchema),
    data: z.union([
      z.lazy(() => MealUpdateWithoutMenusInputObjectSchema),
      z.lazy(() => MealUncheckedUpdateWithoutMenusInputObjectSchema),
    ]),
  })
  .strict();

export const MealUpdateWithWhereUniqueWithoutMenusInputObjectSchema = Schema;
