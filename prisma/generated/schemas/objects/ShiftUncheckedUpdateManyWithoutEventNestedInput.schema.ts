import { z } from 'zod';
import { ShiftCreateWithoutEventInputObjectSchema } from './ShiftCreateWithoutEventInput.schema';
import { ShiftUncheckedCreateWithoutEventInputObjectSchema } from './ShiftUncheckedCreateWithoutEventInput.schema';
import { ShiftCreateOrConnectWithoutEventInputObjectSchema } from './ShiftCreateOrConnectWithoutEventInput.schema';
import { ShiftUpsertWithWhereUniqueWithoutEventInputObjectSchema } from './ShiftUpsertWithWhereUniqueWithoutEventInput.schema';
import { ShiftCreateManyEventInputEnvelopeObjectSchema } from './ShiftCreateManyEventInputEnvelope.schema';
import { ShiftWhereUniqueInputObjectSchema } from './ShiftWhereUniqueInput.schema';
import { ShiftUpdateWithWhereUniqueWithoutEventInputObjectSchema } from './ShiftUpdateWithWhereUniqueWithoutEventInput.schema';
import { ShiftUpdateManyWithWhereWithoutEventInputObjectSchema } from './ShiftUpdateManyWithWhereWithoutEventInput.schema';
import { ShiftScalarWhereInputObjectSchema } from './ShiftScalarWhereInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftUncheckedUpdateManyWithoutEventNestedInput> =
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
      upsert: z
        .union([
          z.lazy(() => ShiftUpsertWithWhereUniqueWithoutEventInputObjectSchema),
          z
            .lazy(() => ShiftUpsertWithWhereUniqueWithoutEventInputObjectSchema)
            .array(),
        ])
        .optional(),
      createMany: z
        .lazy(() => ShiftCreateManyEventInputEnvelopeObjectSchema)
        .optional(),
      set: z
        .union([
          z.lazy(() => ShiftWhereUniqueInputObjectSchema),
          z.lazy(() => ShiftWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      disconnect: z
        .union([
          z.lazy(() => ShiftWhereUniqueInputObjectSchema),
          z.lazy(() => ShiftWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      delete: z
        .union([
          z.lazy(() => ShiftWhereUniqueInputObjectSchema),
          z.lazy(() => ShiftWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      connect: z
        .union([
          z.lazy(() => ShiftWhereUniqueInputObjectSchema),
          z.lazy(() => ShiftWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      update: z
        .union([
          z.lazy(() => ShiftUpdateWithWhereUniqueWithoutEventInputObjectSchema),
          z
            .lazy(() => ShiftUpdateWithWhereUniqueWithoutEventInputObjectSchema)
            .array(),
        ])
        .optional(),
      updateMany: z
        .union([
          z.lazy(() => ShiftUpdateManyWithWhereWithoutEventInputObjectSchema),
          z
            .lazy(() => ShiftUpdateManyWithWhereWithoutEventInputObjectSchema)
            .array(),
        ])
        .optional(),
      deleteMany: z
        .union([
          z.lazy(() => ShiftScalarWhereInputObjectSchema),
          z.lazy(() => ShiftScalarWhereInputObjectSchema).array(),
        ])
        .optional(),
    })
    .strict();

export const ShiftUncheckedUpdateManyWithoutEventNestedInputObjectSchema =
  Schema;
