import { z } from 'zod';
import { ShiftWhereUniqueInputObjectSchema } from './ShiftWhereUniqueInput.schema';
import { ShiftCreateWithoutRequestInputObjectSchema } from './ShiftCreateWithoutRequestInput.schema';
import { ShiftUncheckedCreateWithoutRequestInputObjectSchema } from './ShiftUncheckedCreateWithoutRequestInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftCreateOrConnectWithoutRequestInput> = z
  .object({
    where: z.lazy(() => ShiftWhereUniqueInputObjectSchema),
    create: z.union([
      z.lazy(() => ShiftCreateWithoutRequestInputObjectSchema),
      z.lazy(() => ShiftUncheckedCreateWithoutRequestInputObjectSchema),
    ]),
  })
  .strict();

export const ShiftCreateOrConnectWithoutRequestInputObjectSchema = Schema;
