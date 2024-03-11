import { z } from 'zod';
import { ShiftCreateWithoutMealArtistInputObjectSchema } from './ShiftCreateWithoutMealArtistInput.schema';
import { ShiftUncheckedCreateWithoutMealArtistInputObjectSchema } from './ShiftUncheckedCreateWithoutMealArtistInput.schema';
import { ShiftCreateOrConnectWithoutMealArtistInputObjectSchema } from './ShiftCreateOrConnectWithoutMealArtistInput.schema';
import { ShiftCreateManyMealArtistInputEnvelopeObjectSchema } from './ShiftCreateManyMealArtistInputEnvelope.schema';
import { ShiftWhereUniqueInputObjectSchema } from './ShiftWhereUniqueInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftUncheckedCreateNestedManyWithoutMealArtistInput> =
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
      createMany: z
        .lazy(() => ShiftCreateManyMealArtistInputEnvelopeObjectSchema)
        .optional(),
      connect: z
        .union([
          z.lazy(() => ShiftWhereUniqueInputObjectSchema),
          z.lazy(() => ShiftWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
    })
    .strict();

export const ShiftUncheckedCreateNestedManyWithoutMealArtistInputObjectSchema =
  Schema;
