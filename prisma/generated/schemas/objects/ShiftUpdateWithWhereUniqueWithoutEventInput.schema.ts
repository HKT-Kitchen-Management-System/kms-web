import { z } from 'zod';
import { ShiftWhereUniqueInputObjectSchema } from './ShiftWhereUniqueInput.schema';
import { ShiftUpdateWithoutEventInputObjectSchema } from './ShiftUpdateWithoutEventInput.schema';
import { ShiftUncheckedUpdateWithoutEventInputObjectSchema } from './ShiftUncheckedUpdateWithoutEventInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftUpdateWithWhereUniqueWithoutEventInput> = z
  .object({
    where: z.lazy(() => ShiftWhereUniqueInputObjectSchema),
    data: z.union([
      z.lazy(() => ShiftUpdateWithoutEventInputObjectSchema),
      z.lazy(() => ShiftUncheckedUpdateWithoutEventInputObjectSchema),
    ]),
  })
  .strict();

export const ShiftUpdateWithWhereUniqueWithoutEventInputObjectSchema = Schema;
