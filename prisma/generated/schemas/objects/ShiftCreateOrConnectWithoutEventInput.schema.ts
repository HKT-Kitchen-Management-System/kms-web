import { z } from 'zod';
import { ShiftWhereUniqueInputObjectSchema } from './ShiftWhereUniqueInput.schema';
import { ShiftCreateWithoutEventInputObjectSchema } from './ShiftCreateWithoutEventInput.schema';
import { ShiftUncheckedCreateWithoutEventInputObjectSchema } from './ShiftUncheckedCreateWithoutEventInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftCreateOrConnectWithoutEventInput> = z
  .object({
    where: z.lazy(() => ShiftWhereUniqueInputObjectSchema),
    create: z.union([
      z.lazy(() => ShiftCreateWithoutEventInputObjectSchema),
      z.lazy(() => ShiftUncheckedCreateWithoutEventInputObjectSchema),
    ]),
  })
  .strict();

export const ShiftCreateOrConnectWithoutEventInputObjectSchema = Schema;
