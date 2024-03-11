import { z } from 'zod';
import { ShiftWhereUniqueInputObjectSchema } from './ShiftWhereUniqueInput.schema';
import { ShiftCreateWithoutOrdersInputObjectSchema } from './ShiftCreateWithoutOrdersInput.schema';
import { ShiftUncheckedCreateWithoutOrdersInputObjectSchema } from './ShiftUncheckedCreateWithoutOrdersInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftCreateOrConnectWithoutOrdersInput> = z
  .object({
    where: z.lazy(() => ShiftWhereUniqueInputObjectSchema),
    create: z.union([
      z.lazy(() => ShiftCreateWithoutOrdersInputObjectSchema),
      z.lazy(() => ShiftUncheckedCreateWithoutOrdersInputObjectSchema),
    ]),
  })
  .strict();

export const ShiftCreateOrConnectWithoutOrdersInputObjectSchema = Schema;
