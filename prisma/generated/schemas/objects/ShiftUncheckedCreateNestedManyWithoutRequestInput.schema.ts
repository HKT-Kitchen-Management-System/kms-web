import { z } from 'zod';
import { ShiftCreateWithoutRequestInputObjectSchema } from './ShiftCreateWithoutRequestInput.schema';
import { ShiftUncheckedCreateWithoutRequestInputObjectSchema } from './ShiftUncheckedCreateWithoutRequestInput.schema';
import { ShiftCreateOrConnectWithoutRequestInputObjectSchema } from './ShiftCreateOrConnectWithoutRequestInput.schema';
import { ShiftCreateManyRequestInputEnvelopeObjectSchema } from './ShiftCreateManyRequestInputEnvelope.schema';
import { ShiftWhereUniqueInputObjectSchema } from './ShiftWhereUniqueInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftUncheckedCreateNestedManyWithoutRequestInput> =
  z
    .object({
      create: z
        .union([
          z.lazy(() => ShiftCreateWithoutRequestInputObjectSchema),
          z.lazy(() => ShiftCreateWithoutRequestInputObjectSchema).array(),
          z.lazy(() => ShiftUncheckedCreateWithoutRequestInputObjectSchema),
          z
            .lazy(() => ShiftUncheckedCreateWithoutRequestInputObjectSchema)
            .array(),
        ])
        .optional(),
      connectOrCreate: z
        .union([
          z.lazy(() => ShiftCreateOrConnectWithoutRequestInputObjectSchema),
          z
            .lazy(() => ShiftCreateOrConnectWithoutRequestInputObjectSchema)
            .array(),
        ])
        .optional(),
      createMany: z
        .lazy(() => ShiftCreateManyRequestInputEnvelopeObjectSchema)
        .optional(),
      connect: z
        .union([
          z.lazy(() => ShiftWhereUniqueInputObjectSchema),
          z.lazy(() => ShiftWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
    })
    .strict();

export const ShiftUncheckedCreateNestedManyWithoutRequestInputObjectSchema =
  Schema;
