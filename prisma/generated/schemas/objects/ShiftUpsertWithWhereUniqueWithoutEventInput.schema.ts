import { z } from 'zod';
import { ShiftWhereUniqueInputObjectSchema } from './ShiftWhereUniqueInput.schema';
import { ShiftUpdateWithoutEventInputObjectSchema } from './ShiftUpdateWithoutEventInput.schema';
import { ShiftUncheckedUpdateWithoutEventInputObjectSchema } from './ShiftUncheckedUpdateWithoutEventInput.schema';
import { ShiftCreateWithoutEventInputObjectSchema } from './ShiftCreateWithoutEventInput.schema';
import { ShiftUncheckedCreateWithoutEventInputObjectSchema } from './ShiftUncheckedCreateWithoutEventInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftUpsertWithWhereUniqueWithoutEventInput> = z
  .object({
    where: z.lazy(() => ShiftWhereUniqueInputObjectSchema),
    update: z.union([
      z.lazy(() => ShiftUpdateWithoutEventInputObjectSchema),
      z.lazy(() => ShiftUncheckedUpdateWithoutEventInputObjectSchema),
    ]),
    create: z.union([
      z.lazy(() => ShiftCreateWithoutEventInputObjectSchema),
      z.lazy(() => ShiftUncheckedCreateWithoutEventInputObjectSchema),
    ]),
  })
  .strict();

export const ShiftUpsertWithWhereUniqueWithoutEventInputObjectSchema = Schema;
