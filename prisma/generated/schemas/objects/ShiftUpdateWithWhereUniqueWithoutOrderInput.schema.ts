import { z } from 'zod';
import { ShiftWhereUniqueInputObjectSchema } from './ShiftWhereUniqueInput.schema';
import { ShiftUpdateWithoutOrderInputObjectSchema } from './ShiftUpdateWithoutOrderInput.schema';
import { ShiftUncheckedUpdateWithoutOrderInputObjectSchema } from './ShiftUncheckedUpdateWithoutOrderInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftUpdateWithWhereUniqueWithoutOrderInput> = z
  .object({
    where: z.lazy(() => ShiftWhereUniqueInputObjectSchema),
    data: z.union([
      z.lazy(() => ShiftUpdateWithoutOrderInputObjectSchema),
      z.lazy(() => ShiftUncheckedUpdateWithoutOrderInputObjectSchema),
    ]),
  })
  .strict();

export const ShiftUpdateWithWhereUniqueWithoutOrderInputObjectSchema = Schema;
