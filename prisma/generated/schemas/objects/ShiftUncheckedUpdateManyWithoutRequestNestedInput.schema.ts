import { z } from 'zod';
import { ShiftCreateWithoutRequestInputObjectSchema } from './ShiftCreateWithoutRequestInput.schema';
import { ShiftUncheckedCreateWithoutRequestInputObjectSchema } from './ShiftUncheckedCreateWithoutRequestInput.schema';
import { ShiftCreateOrConnectWithoutRequestInputObjectSchema } from './ShiftCreateOrConnectWithoutRequestInput.schema';
import { ShiftUpsertWithWhereUniqueWithoutRequestInputObjectSchema } from './ShiftUpsertWithWhereUniqueWithoutRequestInput.schema';
import { ShiftCreateManyRequestInputEnvelopeObjectSchema } from './ShiftCreateManyRequestInputEnvelope.schema';
import { ShiftWhereUniqueInputObjectSchema } from './ShiftWhereUniqueInput.schema';
import { ShiftUpdateWithWhereUniqueWithoutRequestInputObjectSchema } from './ShiftUpdateWithWhereUniqueWithoutRequestInput.schema';
import { ShiftUpdateManyWithWhereWithoutRequestInputObjectSchema } from './ShiftUpdateManyWithWhereWithoutRequestInput.schema';
import { ShiftScalarWhereInputObjectSchema } from './ShiftScalarWhereInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftUncheckedUpdateManyWithoutRequestNestedInput> =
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
      upsert: z
        .union([
          z.lazy(
            () => ShiftUpsertWithWhereUniqueWithoutRequestInputObjectSchema,
          ),
          z
            .lazy(
              () => ShiftUpsertWithWhereUniqueWithoutRequestInputObjectSchema,
            )
            .array(),
        ])
        .optional(),
      createMany: z
        .lazy(() => ShiftCreateManyRequestInputEnvelopeObjectSchema)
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
          z.lazy(
            () => ShiftUpdateWithWhereUniqueWithoutRequestInputObjectSchema,
          ),
          z
            .lazy(
              () => ShiftUpdateWithWhereUniqueWithoutRequestInputObjectSchema,
            )
            .array(),
        ])
        .optional(),
      updateMany: z
        .union([
          z.lazy(() => ShiftUpdateManyWithWhereWithoutRequestInputObjectSchema),
          z
            .lazy(() => ShiftUpdateManyWithWhereWithoutRequestInputObjectSchema)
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

export const ShiftUncheckedUpdateManyWithoutRequestNestedInputObjectSchema =
  Schema;
