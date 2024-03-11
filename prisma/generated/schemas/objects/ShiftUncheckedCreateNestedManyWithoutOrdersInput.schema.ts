import { z } from 'zod';
import { ShiftCreateWithoutOrdersInputObjectSchema } from './ShiftCreateWithoutOrdersInput.schema';
import { ShiftUncheckedCreateWithoutOrdersInputObjectSchema } from './ShiftUncheckedCreateWithoutOrdersInput.schema';
import { ShiftCreateOrConnectWithoutOrdersInputObjectSchema } from './ShiftCreateOrConnectWithoutOrdersInput.schema';
import { ShiftWhereUniqueInputObjectSchema } from './ShiftWhereUniqueInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftUncheckedCreateNestedManyWithoutOrdersInput> =
  z
    .object({
      create: z
        .union([
          z.lazy(() => ShiftCreateWithoutOrdersInputObjectSchema),
          z.lazy(() => ShiftCreateWithoutOrdersInputObjectSchema).array(),
          z.lazy(() => ShiftUncheckedCreateWithoutOrdersInputObjectSchema),
          z
            .lazy(() => ShiftUncheckedCreateWithoutOrdersInputObjectSchema)
            .array(),
        ])
        .optional(),
      connectOrCreate: z
        .union([
          z.lazy(() => ShiftCreateOrConnectWithoutOrdersInputObjectSchema),
          z
            .lazy(() => ShiftCreateOrConnectWithoutOrdersInputObjectSchema)
            .array(),
        ])
        .optional(),
      connect: z
        .union([
          z.lazy(() => ShiftWhereUniqueInputObjectSchema),
          z.lazy(() => ShiftWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
    })
    .strict();

export const ShiftUncheckedCreateNestedManyWithoutOrdersInputObjectSchema =
  Schema;
