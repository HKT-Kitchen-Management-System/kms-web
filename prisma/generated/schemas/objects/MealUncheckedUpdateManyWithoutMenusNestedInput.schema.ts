import { z } from 'zod';
import { MealCreateWithoutMenusInputObjectSchema } from './MealCreateWithoutMenusInput.schema';
import { MealUncheckedCreateWithoutMenusInputObjectSchema } from './MealUncheckedCreateWithoutMenusInput.schema';
import { MealCreateOrConnectWithoutMenusInputObjectSchema } from './MealCreateOrConnectWithoutMenusInput.schema';
import { MealUpsertWithWhereUniqueWithoutMenusInputObjectSchema } from './MealUpsertWithWhereUniqueWithoutMenusInput.schema';
import { MealWhereUniqueInputObjectSchema } from './MealWhereUniqueInput.schema';
import { MealUpdateWithWhereUniqueWithoutMenusInputObjectSchema } from './MealUpdateWithWhereUniqueWithoutMenusInput.schema';
import { MealUpdateManyWithWhereWithoutMenusInputObjectSchema } from './MealUpdateManyWithWhereWithoutMenusInput.schema';
import { MealScalarWhereInputObjectSchema } from './MealScalarWhereInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MealUncheckedUpdateManyWithoutMenusNestedInput> =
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
      upsert: z
        .union([
          z.lazy(() => MealUpsertWithWhereUniqueWithoutMenusInputObjectSchema),
          z
            .lazy(() => MealUpsertWithWhereUniqueWithoutMenusInputObjectSchema)
            .array(),
        ])
        .optional(),
      set: z
        .union([
          z.lazy(() => MealWhereUniqueInputObjectSchema),
          z.lazy(() => MealWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      disconnect: z
        .union([
          z.lazy(() => MealWhereUniqueInputObjectSchema),
          z.lazy(() => MealWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      delete: z
        .union([
          z.lazy(() => MealWhereUniqueInputObjectSchema),
          z.lazy(() => MealWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      connect: z
        .union([
          z.lazy(() => MealWhereUniqueInputObjectSchema),
          z.lazy(() => MealWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      update: z
        .union([
          z.lazy(() => MealUpdateWithWhereUniqueWithoutMenusInputObjectSchema),
          z
            .lazy(() => MealUpdateWithWhereUniqueWithoutMenusInputObjectSchema)
            .array(),
        ])
        .optional(),
      updateMany: z
        .union([
          z.lazy(() => MealUpdateManyWithWhereWithoutMenusInputObjectSchema),
          z
            .lazy(() => MealUpdateManyWithWhereWithoutMenusInputObjectSchema)
            .array(),
        ])
        .optional(),
      deleteMany: z
        .union([
          z.lazy(() => MealScalarWhereInputObjectSchema),
          z.lazy(() => MealScalarWhereInputObjectSchema).array(),
        ])
        .optional(),
    })
    .strict();

export const MealUncheckedUpdateManyWithoutMenusNestedInputObjectSchema =
  Schema;
