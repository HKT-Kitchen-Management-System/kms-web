import { z } from 'zod';
import { ShiftWhereUniqueInputObjectSchema } from './ShiftWhereUniqueInput.schema';
import { ShiftCreateWithoutMealArtistInputObjectSchema } from './ShiftCreateWithoutMealArtistInput.schema';
import { ShiftUncheckedCreateWithoutMealArtistInputObjectSchema } from './ShiftUncheckedCreateWithoutMealArtistInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftCreateOrConnectWithoutMealArtistInput> = z
  .object({
    where: z.lazy(() => ShiftWhereUniqueInputObjectSchema),
    create: z.union([
      z.lazy(() => ShiftCreateWithoutMealArtistInputObjectSchema),
      z.lazy(() => ShiftUncheckedCreateWithoutMealArtistInputObjectSchema),
    ]),
  })
  .strict();

export const ShiftCreateOrConnectWithoutMealArtistInputObjectSchema = Schema;
