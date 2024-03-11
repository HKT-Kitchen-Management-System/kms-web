import { z } from 'zod';
import { ShiftWhereUniqueInputObjectSchema } from './ShiftWhereUniqueInput.schema';
import { ShiftUpdateWithoutMealArtistInputObjectSchema } from './ShiftUpdateWithoutMealArtistInput.schema';
import { ShiftUncheckedUpdateWithoutMealArtistInputObjectSchema } from './ShiftUncheckedUpdateWithoutMealArtistInput.schema';
import { ShiftCreateWithoutMealArtistInputObjectSchema } from './ShiftCreateWithoutMealArtistInput.schema';
import { ShiftUncheckedCreateWithoutMealArtistInputObjectSchema } from './ShiftUncheckedCreateWithoutMealArtistInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftUpsertWithWhereUniqueWithoutMealArtistInput> =
  z
    .object({
      where: z.lazy(() => ShiftWhereUniqueInputObjectSchema),
      update: z.union([
        z.lazy(() => ShiftUpdateWithoutMealArtistInputObjectSchema),
        z.lazy(() => ShiftUncheckedUpdateWithoutMealArtistInputObjectSchema),
      ]),
      create: z.union([
        z.lazy(() => ShiftCreateWithoutMealArtistInputObjectSchema),
        z.lazy(() => ShiftUncheckedCreateWithoutMealArtistInputObjectSchema),
      ]),
    })
    .strict();

export const ShiftUpsertWithWhereUniqueWithoutMealArtistInputObjectSchema =
  Schema;
