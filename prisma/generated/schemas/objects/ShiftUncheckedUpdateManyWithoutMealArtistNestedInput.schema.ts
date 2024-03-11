import { z } from 'zod';
import { ShiftCreateWithoutMealArtistInputObjectSchema } from './ShiftCreateWithoutMealArtistInput.schema';
import { ShiftUncheckedCreateWithoutMealArtistInputObjectSchema } from './ShiftUncheckedCreateWithoutMealArtistInput.schema';
import { ShiftCreateOrConnectWithoutMealArtistInputObjectSchema } from './ShiftCreateOrConnectWithoutMealArtistInput.schema';
import { ShiftUpsertWithWhereUniqueWithoutMealArtistInputObjectSchema } from './ShiftUpsertWithWhereUniqueWithoutMealArtistInput.schema';
import { ShiftCreateManyMealArtistInputEnvelopeObjectSchema } from './ShiftCreateManyMealArtistInputEnvelope.schema';
import { ShiftWhereUniqueInputObjectSchema } from './ShiftWhereUniqueInput.schema';
import { ShiftUpdateWithWhereUniqueWithoutMealArtistInputObjectSchema } from './ShiftUpdateWithWhereUniqueWithoutMealArtistInput.schema';
import { ShiftUpdateManyWithWhereWithoutMealArtistInputObjectSchema } from './ShiftUpdateManyWithWhereWithoutMealArtistInput.schema';
import { ShiftScalarWhereInputObjectSchema } from './ShiftScalarWhereInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftUncheckedUpdateManyWithoutMealArtistNestedInput> =
  z
    .object({
      create: z
        .union([
          z.lazy(() => ShiftCreateWithoutMealArtistInputObjectSchema),
          z.lazy(() => ShiftCreateWithoutMealArtistInputObjectSchema).array(),
          z.lazy(() => ShiftUncheckedCreateWithoutMealArtistInputObjectSchema),
          z
            .lazy(() => ShiftUncheckedCreateWithoutMealArtistInputObjectSchema)
            .array(),
        ])
        .optional(),
      connectOrCreate: z
        .union([
          z.lazy(() => ShiftCreateOrConnectWithoutMealArtistInputObjectSchema),
          z
            .lazy(() => ShiftCreateOrConnectWithoutMealArtistInputObjectSchema)
            .array(),
        ])
        .optional(),
      upsert: z
        .union([
          z.lazy(
            () => ShiftUpsertWithWhereUniqueWithoutMealArtistInputObjectSchema,
          ),
          z
            .lazy(
              () =>
                ShiftUpsertWithWhereUniqueWithoutMealArtistInputObjectSchema,
            )
            .array(),
        ])
        .optional(),
      createMany: z
        .lazy(() => ShiftCreateManyMealArtistInputEnvelopeObjectSchema)
        .optional(),
      set: z
        .union([
          z.lazy(() => ShiftWhereUniqueInputObjectSchema),
          z.lazy(() => ShiftWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      disconnect: z
        .union([
          z.lazy(() => ShiftWhereUniqueInputObjectSchema),
          z.lazy(() => ShiftWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      delete: z
        .union([
          z.lazy(() => ShiftWhereUniqueInputObjectSchema),
          z.lazy(() => ShiftWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      connect: z
        .union([
          z.lazy(() => ShiftWhereUniqueInputObjectSchema),
          z.lazy(() => ShiftWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      update: z
        .union([
          z.lazy(
            () => ShiftUpdateWithWhereUniqueWithoutMealArtistInputObjectSchema,
          ),
          z
            .lazy(
              () =>
                ShiftUpdateWithWhereUniqueWithoutMealArtistInputObjectSchema,
            )
            .array(),
        ])
        .optional(),
      updateMany: z
        .union([
          z.lazy(
            () => ShiftUpdateManyWithWhereWithoutMealArtistInputObjectSchema,
          ),
          z
            .lazy(
              () => ShiftUpdateManyWithWhereWithoutMealArtistInputObjectSchema,
            )
            .array(),
        ])
        .optional(),
      deleteMany: z
        .union([
          z.lazy(() => ShiftScalarWhereInputObjectSchema),
          z.lazy(() => ShiftScalarWhereInputObjectSchema).array(),
        ])
        .optional(),
    })
    .strict();

export const ShiftUncheckedUpdateManyWithoutMealArtistNestedInputObjectSchema =
  Schema;
