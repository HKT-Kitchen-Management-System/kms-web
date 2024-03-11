import { z } from 'zod';
import { MenuCreateWithoutRequestInputObjectSchema } from './MenuCreateWithoutRequestInput.schema';
import { MenuUncheckedCreateWithoutRequestInputObjectSchema } from './MenuUncheckedCreateWithoutRequestInput.schema';
import { MenuCreateOrConnectWithoutRequestInputObjectSchema } from './MenuCreateOrConnectWithoutRequestInput.schema';
import { MenuUpsertWithWhereUniqueWithoutRequestInputObjectSchema } from './MenuUpsertWithWhereUniqueWithoutRequestInput.schema';
import { MenuCreateManyRequestInputEnvelopeObjectSchema } from './MenuCreateManyRequestInputEnvelope.schema';
import { MenuWhereUniqueInputObjectSchema } from './MenuWhereUniqueInput.schema';
import { MenuUpdateWithWhereUniqueWithoutRequestInputObjectSchema } from './MenuUpdateWithWhereUniqueWithoutRequestInput.schema';
import { MenuUpdateManyWithWhereWithoutRequestInputObjectSchema } from './MenuUpdateManyWithWhereWithoutRequestInput.schema';
import { MenuScalarWhereInputObjectSchema } from './MenuScalarWhereInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuUncheckedUpdateManyWithoutRequestNestedInput> =
  z
    .object({
      create: z
        .union([
          z.lazy(() => MenuCreateWithoutRequestInputObjectSchema),
          z.lazy(() => MenuCreateWithoutRequestInputObjectSchema).array(),
          z.lazy(() => MenuUncheckedCreateWithoutRequestInputObjectSchema),
          z
            .lazy(() => MenuUncheckedCreateWithoutRequestInputObjectSchema)
            .array(),
        ])
        .optional(),
      connectOrCreate: z
        .union([
          z.lazy(() => MenuCreateOrConnectWithoutRequestInputObjectSchema),
          z
            .lazy(() => MenuCreateOrConnectWithoutRequestInputObjectSchema)
            .array(),
        ])
        .optional(),
      upsert: z
        .union([
          z.lazy(
            () => MenuUpsertWithWhereUniqueWithoutRequestInputObjectSchema,
          ),
          z
            .lazy(
              () => MenuUpsertWithWhereUniqueWithoutRequestInputObjectSchema,
            )
            .array(),
        ])
        .optional(),
      createMany: z
        .lazy(() => MenuCreateManyRequestInputEnvelopeObjectSchema)
        .optional(),
      set: z
        .union([
          z.lazy(() => MenuWhereUniqueInputObjectSchema),
          z.lazy(() => MenuWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      disconnect: z
        .union([
          z.lazy(() => MenuWhereUniqueInputObjectSchema),
          z.lazy(() => MenuWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      delete: z
        .union([
          z.lazy(() => MenuWhereUniqueInputObjectSchema),
          z.lazy(() => MenuWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      connect: z
        .union([
          z.lazy(() => MenuWhereUniqueInputObjectSchema),
          z.lazy(() => MenuWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      update: z
        .union([
          z.lazy(
            () => MenuUpdateWithWhereUniqueWithoutRequestInputObjectSchema,
          ),
          z
            .lazy(
              () => MenuUpdateWithWhereUniqueWithoutRequestInputObjectSchema,
            )
            .array(),
        ])
        .optional(),
      updateMany: z
        .union([
          z.lazy(() => MenuUpdateManyWithWhereWithoutRequestInputObjectSchema),
          z
            .lazy(() => MenuUpdateManyWithWhereWithoutRequestInputObjectSchema)
            .array(),
        ])
        .optional(),
      deleteMany: z
        .union([
          z.lazy(() => MenuScalarWhereInputObjectSchema),
          z.lazy(() => MenuScalarWhereInputObjectSchema).array(),
        ])
        .optional(),
    })
    .strict();

export const MenuUncheckedUpdateManyWithoutRequestNestedInputObjectSchema =
  Schema;
