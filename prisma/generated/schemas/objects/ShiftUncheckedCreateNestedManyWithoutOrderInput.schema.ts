import { z } from 'zod';
import { ShiftCreateWithoutOrderInputObjectSchema } from './ShiftCreateWithoutOrderInput.schema';
import { ShiftUncheckedCreateWithoutOrderInputObjectSchema } from './ShiftUncheckedCreateWithoutOrderInput.schema';
import { ShiftCreateOrConnectWithoutOrderInputObjectSchema } from './ShiftCreateOrConnectWithoutOrderInput.schema';
import { ShiftCreateManyOrderInputEnvelopeObjectSchema } from './ShiftCreateManyOrderInputEnvelope.schema';
import { ShiftWhereUniqueInputObjectSchema } from './ShiftWhereUniqueInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftUncheckedCreateNestedManyWithoutOrderInput> =
  z
    .object({
      create: z
        .union([
          z.lazy(() => ShiftCreateWithoutOrderInputObjectSchema),
          z.lazy(() => ShiftCreateWithoutOrderInputObjectSchema).array(),
          z.lazy(() => ShiftUncheckedCreateWithoutOrderInputObjectSchema),
          z
            .lazy(() => ShiftUncheckedCreateWithoutOrderInputObjectSchema)
            .array(),
        ])
        .optional(),
      connectOrCreate: z
        .union([
          z.lazy(() => ShiftCreateOrConnectWithoutOrderInputObjectSchema),
          z
            .lazy(() => ShiftCreateOrConnectWithoutOrderInputObjectSchema)
            .array(),
        ])
        .optional(),
      createMany: z
        .lazy(() => ShiftCreateManyOrderInputEnvelopeObjectSchema)
        .optional(),
      connect: z
        .union([
          z.lazy(() => ShiftWhereUniqueInputObjectSchema),
          z.lazy(() => ShiftWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
    })
    .strict();

export const ShiftUncheckedCreateNestedManyWithoutOrderInputObjectSchema =
  Schema;
