import { z } from 'zod';
import { MenuCreateWithoutItemsInputObjectSchema } from './MenuCreateWithoutItemsInput.schema';
import { MenuUncheckedCreateWithoutItemsInputObjectSchema } from './MenuUncheckedCreateWithoutItemsInput.schema';
import { MenuCreateOrConnectWithoutItemsInputObjectSchema } from './MenuCreateOrConnectWithoutItemsInput.schema';
import { MenuWhereUniqueInputObjectSchema } from './MenuWhereUniqueInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuUncheckedCreateNestedManyWithoutItemsInput> =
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
      connect: z
        .union([
          z.lazy(() => MenuWhereUniqueInputObjectSchema),
          z.lazy(() => MenuWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
    })
    .strict();

export const MenuUncheckedCreateNestedManyWithoutItemsInputObjectSchema =
  Schema;
