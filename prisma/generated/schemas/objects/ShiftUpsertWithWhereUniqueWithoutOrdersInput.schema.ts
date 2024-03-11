import { z } from 'zod';
import { ShiftWhereUniqueInputObjectSchema } from './ShiftWhereUniqueInput.schema';
import { ShiftUpdateWithoutOrdersInputObjectSchema } from './ShiftUpdateWithoutOrdersInput.schema';
import { ShiftUncheckedUpdateWithoutOrdersInputObjectSchema } from './ShiftUncheckedUpdateWithoutOrdersInput.schema';
import { ShiftCreateWithoutOrdersInputObjectSchema } from './ShiftCreateWithoutOrdersInput.schema';
import { ShiftUncheckedCreateWithoutOrdersInputObjectSchema } from './ShiftUncheckedCreateWithoutOrdersInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftUpsertWithWhereUniqueWithoutOrdersInput> = z
  .object({
    where: z.lazy(() => ShiftWhereUniqueInputObjectSchema),
    update: z.union([
      z.lazy(() => ShiftUpdateWithoutOrdersInputObjectSchema),
      z.lazy(() => ShiftUncheckedUpdateWithoutOrdersInputObjectSchema),
    ]),
    create: z.union([
      z.lazy(() => ShiftCreateWithoutOrdersInputObjectSchema),
      z.lazy(() => ShiftUncheckedCreateWithoutOrdersInputObjectSchema),
    ]),
  })
  .strict();

export const ShiftUpsertWithWhereUniqueWithoutOrdersInputObjectSchema = Schema;
