import { z } from 'zod';
import { ShiftWhereUniqueInputObjectSchema } from './ShiftWhereUniqueInput.schema';
import { ShiftUpdateWithoutMealArtistInputObjectSchema } from './ShiftUpdateWithoutMealArtistInput.schema';
import { ShiftUncheckedUpdateWithoutMealArtistInputObjectSchema } from './ShiftUncheckedUpdateWithoutMealArtistInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftUpdateWithWhereUniqueWithoutMealArtistInput> =
  z
    .object({
      where: z.lazy(() => ShiftWhereUniqueInputObjectSchema),
      data: z.union([
        z.lazy(() => ShiftUpdateWithoutMealArtistInputObjectSchema),
        z.lazy(() => ShiftUncheckedUpdateWithoutMealArtistInputObjectSchema),
      ]),
    })
    .strict();

export const ShiftUpdateWithWhereUniqueWithoutMealArtistInputObjectSchema =
  Schema;
