import { z } from 'zod';
import { MealCreateWithoutMealArtistsInputObjectSchema } from './MealCreateWithoutMealArtistsInput.schema';
import { MealUncheckedCreateWithoutMealArtistsInputObjectSchema } from './MealUncheckedCreateWithoutMealArtistsInput.schema';
import { MealCreateOrConnectWithoutMealArtistsInputObjectSchema } from './MealCreateOrConnectWithoutMealArtistsInput.schema';
import { MealUpsertWithWhereUniqueWithoutMealArtistsInputObjectSchema } from './MealUpsertWithWhereUniqueWithoutMealArtistsInput.schema';
import { MealWhereUniqueInputObjectSchema } from './MealWhereUniqueInput.schema';
import { MealUpdateWithWhereUniqueWithoutMealArtistsInputObjectSchema } from './MealUpdateWithWhereUniqueWithoutMealArtistsInput.schema';
import { MealUpdateManyWithWhereWithoutMealArtistsInputObjectSchema } from './MealUpdateManyWithWhereWithoutMealArtistsInput.schema';
import { MealScalarWhereInputObjectSchema } from './MealScalarWhereInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MealUncheckedUpdateManyWithoutMealArtistsNestedInput> =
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
      upsert: z
        .union([
          z.lazy(
            () => MealUpsertWithWhereUniqueWithoutMealArtistsInputObjectSchema,
          ),
          z
            .lazy(
              () =>
                MealUpsertWithWhereUniqueWithoutMealArtistsInputObjectSchema,
            )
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
          z.lazy(
            () => MealUpdateWithWhereUniqueWithoutMealArtistsInputObjectSchema,
          ),
          z
            .lazy(
              () =>
                MealUpdateWithWhereUniqueWithoutMealArtistsInputObjectSchema,
            )
            .array(),
        ])
        .optional(),
      updateMany: z
        .union([
          z.lazy(
            () => MealUpdateManyWithWhereWithoutMealArtistsInputObjectSchema,
          ),
          z
            .lazy(
              () => MealUpdateManyWithWhereWithoutMealArtistsInputObjectSchema,
            )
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

export const MealUncheckedUpdateManyWithoutMealArtistsNestedInputObjectSchema =
  Schema;
