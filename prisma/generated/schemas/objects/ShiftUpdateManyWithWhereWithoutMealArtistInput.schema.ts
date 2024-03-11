import { z } from 'zod';
import { ShiftScalarWhereInputObjectSchema } from './ShiftScalarWhereInput.schema';
import { ShiftUpdateManyMutationInputObjectSchema } from './ShiftUpdateManyMutationInput.schema';
import { ShiftUncheckedUpdateManyWithoutShiftsInputObjectSchema } from './ShiftUncheckedUpdateManyWithoutShiftsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftUpdateManyWithWhereWithoutMealArtistInput> =
  z
    .object({
      where: z.lazy(() => ShiftScalarWhereInputObjectSchema),
      data: z.union([
        z.lazy(() => ShiftUpdateManyMutationInputObjectSchema),
        z.lazy(() => ShiftUncheckedUpdateManyWithoutShiftsInputObjectSchema),
      ]),
    })
    .strict();

export const ShiftUpdateManyWithWhereWithoutMealArtistInputObjectSchema =
  Schema;
