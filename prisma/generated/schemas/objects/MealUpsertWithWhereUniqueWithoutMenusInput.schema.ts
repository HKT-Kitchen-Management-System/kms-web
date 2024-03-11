import { z } from 'zod';
import { MealWhereUniqueInputObjectSchema } from './MealWhereUniqueInput.schema';
import { MealUpdateWithoutMenusInputObjectSchema } from './MealUpdateWithoutMenusInput.schema';
import { MealUncheckedUpdateWithoutMenusInputObjectSchema } from './MealUncheckedUpdateWithoutMenusInput.schema';
import { MealCreateWithoutMenusInputObjectSchema } from './MealCreateWithoutMenusInput.schema';
import { MealUncheckedCreateWithoutMenusInputObjectSchema } from './MealUncheckedCreateWithoutMenusInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MealUpsertWithWhereUniqueWithoutMenusInput> = z
  .object({
    where: z.lazy(() => MealWhereUniqueInputObjectSchema),
    update: z.union([
      z.lazy(() => MealUpdateWithoutMenusInputObjectSchema),
      z.lazy(() => MealUncheckedUpdateWithoutMenusInputObjectSchema),
    ]),
    create: z.union([
      z.lazy(() => MealCreateWithoutMenusInputObjectSchema),
      z.lazy(() => MealUncheckedCreateWithoutMenusInputObjectSchema),
    ]),
  })
  .strict();

export const MealUpsertWithWhereUniqueWithoutMenusInputObjectSchema = Schema;
