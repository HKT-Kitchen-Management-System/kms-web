import { z } from 'zod';
import { ShiftWhereUniqueInputObjectSchema } from './ShiftWhereUniqueInput.schema';
import { ShiftCreateWithoutOrderInputObjectSchema } from './ShiftCreateWithoutOrderInput.schema';
import { ShiftUncheckedCreateWithoutOrderInputObjectSchema } from './ShiftUncheckedCreateWithoutOrderInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftCreateOrConnectWithoutOrderInput> = z
  .object({
    where: z.lazy(() => ShiftWhereUniqueInputObjectSchema),
    create: z.union([
      z.lazy(() => ShiftCreateWithoutOrderInputObjectSchema),
      z.lazy(() => ShiftUncheckedCreateWithoutOrderInputObjectSchema),
    ]),
  })
  .strict();

export const ShiftCreateOrConnectWithoutOrderInputObjectSchema = Schema;
