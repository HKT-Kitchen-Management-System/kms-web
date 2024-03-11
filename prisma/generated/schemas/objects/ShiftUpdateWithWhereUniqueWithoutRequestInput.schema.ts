import { z } from 'zod';
import { ShiftWhereUniqueInputObjectSchema } from './ShiftWhereUniqueInput.schema';
import { ShiftUpdateWithoutRequestInputObjectSchema } from './ShiftUpdateWithoutRequestInput.schema';
import { ShiftUncheckedUpdateWithoutRequestInputObjectSchema } from './ShiftUncheckedUpdateWithoutRequestInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftUpdateWithWhereUniqueWithoutRequestInput> =
  z
    .object({
      where: z.lazy(() => ShiftWhereUniqueInputObjectSchema),
      data: z.union([
        z.lazy(() => ShiftUpdateWithoutRequestInputObjectSchema),
        z.lazy(() => ShiftUncheckedUpdateWithoutRequestInputObjectSchema),
      ]),
    })
    .strict();

export const ShiftUpdateWithWhereUniqueWithoutRequestInputObjectSchema = Schema;
