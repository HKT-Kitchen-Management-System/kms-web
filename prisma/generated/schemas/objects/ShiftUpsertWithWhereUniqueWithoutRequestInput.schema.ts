import { z } from 'zod';
import { ShiftWhereUniqueInputObjectSchema } from './ShiftWhereUniqueInput.schema';
import { ShiftUpdateWithoutRequestInputObjectSchema } from './ShiftUpdateWithoutRequestInput.schema';
import { ShiftUncheckedUpdateWithoutRequestInputObjectSchema } from './ShiftUncheckedUpdateWithoutRequestInput.schema';
import { ShiftCreateWithoutRequestInputObjectSchema } from './ShiftCreateWithoutRequestInput.schema';
import { ShiftUncheckedCreateWithoutRequestInputObjectSchema } from './ShiftUncheckedCreateWithoutRequestInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftUpsertWithWhereUniqueWithoutRequestInput> =
  z
    .object({
      where: z.lazy(() => ShiftWhereUniqueInputObjectSchema),
      update: z.union([
        z.lazy(() => ShiftUpdateWithoutRequestInputObjectSchema),
        z.lazy(() => ShiftUncheckedUpdateWithoutRequestInputObjectSchema),
      ]),
      create: z.union([
        z.lazy(() => ShiftCreateWithoutRequestInputObjectSchema),
        z.lazy(() => ShiftUncheckedCreateWithoutRequestInputObjectSchema),
      ]),
    })
    .strict();

export const ShiftUpsertWithWhereUniqueWithoutRequestInputObjectSchema = Schema;
