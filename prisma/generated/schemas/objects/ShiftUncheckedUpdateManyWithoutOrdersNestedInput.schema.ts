import { z } from 'zod';
import { ShiftCreateWithoutOrdersInputObjectSchema } from './ShiftCreateWithoutOrdersInput.schema';
import { ShiftUncheckedCreateWithoutOrdersInputObjectSchema } from './ShiftUncheckedCreateWithoutOrdersInput.schema';
import { ShiftCreateOrConnectWithoutOrdersInputObjectSchema } from './ShiftCreateOrConnectWithoutOrdersInput.schema';
import { ShiftUpsertWithWhereUniqueWithoutOrdersInputObjectSchema } from './ShiftUpsertWithWhereUniqueWithoutOrdersInput.schema';
import { ShiftWhereUniqueInputObjectSchema } from './ShiftWhereUniqueInput.schema';
import { ShiftUpdateWithWhereUniqueWithoutOrdersInputObjectSchema } from './ShiftUpdateWithWhereUniqueWithoutOrdersInput.schema';
import { ShiftUpdateManyWithWhereWithoutOrdersInputObjectSchema } from './ShiftUpdateManyWithWhereWithoutOrdersInput.schema';
import { ShiftScalarWhereInputObjectSchema } from './ShiftScalarWhereInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftUncheckedUpdateManyWithoutOrdersNestedInput> =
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
      upsert: z
        .union([
          z.lazy(
            () => ShiftUpsertWithWhereUniqueWithoutOrdersInputObjectSchema,
          ),
          z
            .lazy(
              () => ShiftUpsertWithWhereUniqueWithoutOrdersInputObjectSchema,
            )
            .array(),
        ])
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
            () => ShiftUpdateWithWhereUniqueWithoutOrdersInputObjectSchema,
          ),
          z
            .lazy(
              () => ShiftUpdateWithWhereUniqueWithoutOrdersInputObjectSchema,
            )
            .array(),
        ])
        .optional(),
      updateMany: z
        .union([
          z.lazy(() => ShiftUpdateManyWithWhereWithoutOrdersInputObjectSchema),
          z
            .lazy(() => ShiftUpdateManyWithWhereWithoutOrdersInputObjectSchema)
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

export const ShiftUncheckedUpdateManyWithoutOrdersNestedInputObjectSchema =
  Schema;
