import { z } from 'zod';
import { ShiftWhereUniqueInputObjectSchema } from './ShiftWhereUniqueInput.schema';
import { ShiftUpdateWithoutOrdersInputObjectSchema } from './ShiftUpdateWithoutOrdersInput.schema';
import { ShiftUncheckedUpdateWithoutOrdersInputObjectSchema } from './ShiftUncheckedUpdateWithoutOrdersInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftUpdateWithWhereUniqueWithoutOrdersInput> = z
  .object({
    where: z.lazy(() => ShiftWhereUniqueInputObjectSchema),
    data: z.union([
      z.lazy(() => ShiftUpdateWithoutOrdersInputObjectSchema),
      z.lazy(() => ShiftUncheckedUpdateWithoutOrdersInputObjectSchema),
    ]),
  })
  .strict();

export const ShiftUpdateWithWhereUniqueWithoutOrdersInputObjectSchema = Schema;
