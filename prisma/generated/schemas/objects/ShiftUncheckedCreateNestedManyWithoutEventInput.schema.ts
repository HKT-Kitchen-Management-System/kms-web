import { z } from 'zod';
import { ShiftCreateWithoutEventInputObjectSchema } from './ShiftCreateWithoutEventInput.schema';
import { ShiftUncheckedCreateWithoutEventInputObjectSchema } from './ShiftUncheckedCreateWithoutEventInput.schema';
import { ShiftCreateOrConnectWithoutEventInputObjectSchema } from './ShiftCreateOrConnectWithoutEventInput.schema';
import { ShiftCreateManyEventInputEnvelopeObjectSchema } from './ShiftCreateManyEventInputEnvelope.schema';
import { ShiftWhereUniqueInputObjectSchema } from './ShiftWhereUniqueInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftUncheckedCreateNestedManyWithoutEventInput> =
  z
    .object({
      create: z
        .union([
          z.lazy(() => ShiftCreateWithoutEventInputObjectSchema),
          z.lazy(() => ShiftCreateWithoutEventInputObjectSchema).array(),
          z.lazy(() => ShiftUncheckedCreateWithoutEventInputObjectSchema),
          z
            .lazy(() => ShiftUncheckedCreateWithoutEventInputObjectSchema)
            .array(),
        ])
        .optional(),
      connectOrCreate: z
        .union([
          z.lazy(() => ShiftCreateOrConnectWithoutEventInputObjectSchema),
          z
            .lazy(() => ShiftCreateOrConnectWithoutEventInputObjectSchema)
            .array(),
        ])
        .optional(),
      createMany: z
        .lazy(() => ShiftCreateManyEventInputEnvelopeObjectSchema)
        .optional(),
      connect: z
        .union([
          z.lazy(() => ShiftWhereUniqueInputObjectSchema),
          z.lazy(() => ShiftWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
    })
    .strict();

export const ShiftUncheckedCreateNestedManyWithoutEventInputObjectSchema =
  Schema;
