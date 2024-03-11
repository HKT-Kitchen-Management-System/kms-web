import { z } from 'zod';
import { MenuCreateWithoutItemsInputObjectSchema } from './MenuCreateWithoutItemsInput.schema';
import { MenuUncheckedCreateWithoutItemsInputObjectSchema } from './MenuUncheckedCreateWithoutItemsInput.schema';
import { MenuCreateOrConnectWithoutItemsInputObjectSchema } from './MenuCreateOrConnectWithoutItemsInput.schema';
import { MenuUpsertWithWhereUniqueWithoutItemsInputObjectSchema } from './MenuUpsertWithWhereUniqueWithoutItemsInput.schema';
import { MenuWhereUniqueInputObjectSchema } from './MenuWhereUniqueInput.schema';
import { MenuUpdateWithWhereUniqueWithoutItemsInputObjectSchema } from './MenuUpdateWithWhereUniqueWithoutItemsInput.schema';
import { MenuUpdateManyWithWhereWithoutItemsInputObjectSchema } from './MenuUpdateManyWithWhereWithoutItemsInput.schema';
import { MenuScalarWhereInputObjectSchema } from './MenuScalarWhereInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuUncheckedUpdateManyWithoutItemsNestedInput> =
  z
    .object({
      create: z
        .union([
          z.lazy(() => MenuCreateWithoutItemsInputObjectSchema),
          z.lazy(() => MenuCreateWithoutItemsInputObjectSchema).array(),
          z.lazy(() => MenuUncheckedCreateWithoutItemsInputObjectSchema),
          z
            .lazy(() => MenuUncheckedCreateWithoutItemsInputObjectSchema)
            .array(),
        ])
        .optional(),
      connectOrCreate: z
        .union([
          z.lazy(() => MenuCreateOrConnectWithoutItemsInputObjectSchema),
          z
            .lazy(() => MenuCreateOrConnectWithoutItemsInputObjectSchema)
            .array(),
        ])
        .optional(),
      upsert: z
        .union([
          z.lazy(() => MenuUpsertWithWhereUniqueWithoutItemsInputObjectSchema),
          z
            .lazy(() => MenuUpsertWithWhereUniqueWithoutItemsInputObjectSchema)
            .array(),
        ])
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
          z.lazy(() => MenuUpdateWithWhereUniqueWithoutItemsInputObjectSchema),
          z
            .lazy(() => MenuUpdateWithWhereUniqueWithoutItemsInputObjectSchema)
            .array(),
        ])
        .optional(),
      updateMany: z
        .union([
          z.lazy(() => MenuUpdateManyWithWhereWithoutItemsInputObjectSchema),
          z
            .lazy(() => MenuUpdateManyWithWhereWithoutItemsInputObjectSchema)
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

export const MenuUncheckedUpdateManyWithoutItemsNestedInputObjectSchema =
  Schema;
