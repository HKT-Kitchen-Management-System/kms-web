import { z } from 'zod';
import { MealCreateWithoutMenusInputObjectSchema } from './MealCreateWithoutMenusInput.schema';
import { MealUncheckedCreateWithoutMenusInputObjectSchema } from './MealUncheckedCreateWithoutMenusInput.schema';
import { MealCreateOrConnectWithoutMenusInputObjectSchema } from './MealCreateOrConnectWithoutMenusInput.schema';
import { MealWhereUniqueInputObjectSchema } from './MealWhereUniqueInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MealUncheckedCreateNestedManyWithoutMenusInput> =
  z
    .object({
      create: z
        .union([
          z.lazy(() => MealCreateWithoutMenusInputObjectSchema),
          z.lazy(() => MealCreateWithoutMenusInputObjectSchema).array(),
          z.lazy(() => MealUncheckedCreateWithoutMenusInputObjectSchema),
          z
            .lazy(() => MealUncheckedCreateWithoutMenusInputObjectSchema)
            .array(),
        ])
        .optional(),
      connectOrCreate: z
        .union([
          z.lazy(() => MealCreateOrConnectWithoutMenusInputObjectSchema),
          z
            .lazy(() => MealCreateOrConnectWithoutMenusInputObjectSchema)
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

export const MealUncheckedCreateNestedManyWithoutMenusInputObjectSchema =
  Schema;
