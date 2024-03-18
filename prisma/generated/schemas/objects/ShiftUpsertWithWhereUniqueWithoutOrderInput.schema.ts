import { z } from 'zod';
import { ShiftWhereUniqueInputObjectSchema } from './ShiftWhereUniqueInput.schema';
import { ShiftUpdateWithoutOrderInputObjectSchema } from './ShiftUpdateWithoutOrderInput.schema';
import { ShiftUncheckedUpdateWithoutOrderInputObjectSchema } from './ShiftUncheckedUpdateWithoutOrderInput.schema';
import { ShiftCreateWithoutOrderInputObjectSchema } from './ShiftCreateWithoutOrderInput.schema';
import { ShiftUncheckedCreateWithoutOrderInputObjectSchema } from './ShiftUncheckedCreateWithoutOrderInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftUpsertWithWhereUniqueWithoutOrderInput> = z
  .object({
    where: z.lazy(() => ShiftWhereUniqueInputObjectSchema),
    update: z.union([
      z.lazy(() => ShiftUpdateWithoutOrderInputObjectSchema),
      z.lazy(() => ShiftUncheckedUpdateWithoutOrderInputObjectSchema),
    ]),
    create: z.union([
      z.lazy(() => ShiftCreateWithoutOrderInputObjectSchema),
      z.lazy(() => ShiftUncheckedCreateWithoutOrderInputObjectSchema),
    ]),
  })
  .strict();

export const ShiftUpsertWithWhereUniqueWithoutOrderInputObjectSchema = Schema;
