import { z } from 'zod';
import { ShiftCreateWithoutOrderInputObjectSchema } from './ShiftCreateWithoutOrderInput.schema';
import { ShiftUncheckedCreateWithoutOrderInputObjectSchema } from './ShiftUncheckedCreateWithoutOrderInput.schema';
import { ShiftCreateOrConnectWithoutOrderInputObjectSchema } from './ShiftCreateOrConnectWithoutOrderInput.schema';
import { ShiftUpsertWithWhereUniqueWithoutOrderInputObjectSchema } from './ShiftUpsertWithWhereUniqueWithoutOrderInput.schema';
import { ShiftCreateManyOrderInputEnvelopeObjectSchema } from './ShiftCreateManyOrderInputEnvelope.schema';
import { ShiftWhereUniqueInputObjectSchema } from './ShiftWhereUniqueInput.schema';
import { ShiftUpdateWithWhereUniqueWithoutOrderInputObjectSchema } from './ShiftUpdateWithWhereUniqueWithoutOrderInput.schema';
import { ShiftUpdateManyWithWhereWithoutOrderInputObjectSchema } from './ShiftUpdateManyWithWhereWithoutOrderInput.schema';
import { ShiftScalarWhereInputObjectSchema } from './ShiftScalarWhereInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftUncheckedUpdateManyWithoutOrderNestedInput> =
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
      upsert: z
        .union([
          z.lazy(() => ShiftUpsertWithWhereUniqueWithoutOrderInputObjectSchema),
          z
            .lazy(() => ShiftUpsertWithWhereUniqueWithoutOrderInputObjectSchema)
            .array(),
        ])
        .optional(),
      createMany: z
        .lazy(() => ShiftCreateManyOrderInputEnvelopeObjectSchema)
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
          z.lazy(() => ShiftUpdateWithWhereUniqueWithoutOrderInputObjectSchema),
          z
            .lazy(() => ShiftUpdateWithWhereUniqueWithoutOrderInputObjectSchema)
            .array(),
        ])
        .optional(),
      updateMany: z
        .union([
          z.lazy(() => ShiftUpdateManyWithWhereWithoutOrderInputObjectSchema),
          z
            .lazy(() => ShiftUpdateManyWithWhereWithoutOrderInputObjectSchema)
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

export const ShiftUncheckedUpdateManyWithoutOrderNestedInputObjectSchema =
  Schema;
