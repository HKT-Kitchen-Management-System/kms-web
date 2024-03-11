import { z } from 'zod';
import { MealWhereUniqueInputObjectSchema } from './MealWhereUniqueInput.schema';
import { MealCreateWithoutMenusInputObjectSchema } from './MealCreateWithoutMenusInput.schema';
import { MealUncheckedCreateWithoutMenusInputObjectSchema } from './MealUncheckedCreateWithoutMenusInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MealCreateOrConnectWithoutMenusInput> = z
  .object({
    where: z.lazy(() => MealWhereUniqueInputObjectSchema),
    create: z.union([
      z.lazy(() => MealCreateWithoutMenusInputObjectSchema),
      z.lazy(() => MealUncheckedCreateWithoutMenusInputObjectSchema),
    ]),
  })
  .strict();

export const MealCreateOrConnectWithoutMenusInputObjectSchema = Schema;
