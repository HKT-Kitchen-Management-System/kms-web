import { z } from 'zod';
import { MenuCreateWithoutOrdersProposedInInputObjectSchema } from './MenuCreateWithoutOrdersProposedInInput.schema';
import { MenuUncheckedCreateWithoutOrdersProposedInInputObjectSchema } from './MenuUncheckedCreateWithoutOrdersProposedInInput.schema';
import { MenuCreateOrConnectWithoutOrdersProposedInInputObjectSchema } from './MenuCreateOrConnectWithoutOrdersProposedInInput.schema';
import { MenuUpsertWithWhereUniqueWithoutOrdersProposedInInputObjectSchema } from './MenuUpsertWithWhereUniqueWithoutOrdersProposedInInput.schema';
import { MenuWhereUniqueInputObjectSchema } from './MenuWhereUniqueInput.schema';
import { MenuUpdateWithWhereUniqueWithoutOrdersProposedInInputObjectSchema } from './MenuUpdateWithWhereUniqueWithoutOrdersProposedInInput.schema';
import { MenuUpdateManyWithWhereWithoutOrdersProposedInInputObjectSchema } from './MenuUpdateManyWithWhereWithoutOrdersProposedInInput.schema';
import { MenuScalarWhereInputObjectSchema } from './MenuScalarWhereInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuUncheckedUpdateManyWithoutOrdersProposedInNestedInput> =
  z
    .object({
      create: z
        .union([
          z.lazy(() => MenuCreateWithoutOrdersProposedInInputObjectSchema),
          z
            .lazy(() => MenuCreateWithoutOrdersProposedInInputObjectSchema)
            .array(),
          z.lazy(
            () => MenuUncheckedCreateWithoutOrdersProposedInInputObjectSchema,
          ),
          z
            .lazy(
              () => MenuUncheckedCreateWithoutOrdersProposedInInputObjectSchema,
            )
            .array(),
        ])
        .optional(),
      connectOrCreate: z
        .union([
          z.lazy(
            () => MenuCreateOrConnectWithoutOrdersProposedInInputObjectSchema,
          ),
          z
            .lazy(
              () => MenuCreateOrConnectWithoutOrdersProposedInInputObjectSchema,
            )
            .array(),
        ])
        .optional(),
      upsert: z
        .union([
          z.lazy(
            () =>
              MenuUpsertWithWhereUniqueWithoutOrdersProposedInInputObjectSchema,
          ),
          z
            .lazy(
              () =>
                MenuUpsertWithWhereUniqueWithoutOrdersProposedInInputObjectSchema,
            )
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
          z.lazy(
            () =>
              MenuUpdateWithWhereUniqueWithoutOrdersProposedInInputObjectSchema,
          ),
          z
            .lazy(
              () =>
                MenuUpdateWithWhereUniqueWithoutOrdersProposedInInputObjectSchema,
            )
            .array(),
        ])
        .optional(),
      updateMany: z
        .union([
          z.lazy(
            () =>
              MenuUpdateManyWithWhereWithoutOrdersProposedInInputObjectSchema,
          ),
          z
            .lazy(
              () =>
                MenuUpdateManyWithWhereWithoutOrdersProposedInInputObjectSchema,
            )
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

export const MenuUncheckedUpdateManyWithoutOrdersProposedInNestedInputObjectSchema =
  Schema;
