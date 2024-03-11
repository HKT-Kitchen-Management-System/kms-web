import { z } from 'zod';
import { MenuCreateWithoutOrdersSelectedInInputObjectSchema } from './MenuCreateWithoutOrdersSelectedInInput.schema';
import { MenuUncheckedCreateWithoutOrdersSelectedInInputObjectSchema } from './MenuUncheckedCreateWithoutOrdersSelectedInInput.schema';
import { MenuCreateOrConnectWithoutOrdersSelectedInInputObjectSchema } from './MenuCreateOrConnectWithoutOrdersSelectedInInput.schema';
import { MenuUpsertWithoutOrdersSelectedInInputObjectSchema } from './MenuUpsertWithoutOrdersSelectedInInput.schema';
import { MenuWhereUniqueInputObjectSchema } from './MenuWhereUniqueInput.schema';
import { MenuUpdateWithoutOrdersSelectedInInputObjectSchema } from './MenuUpdateWithoutOrdersSelectedInInput.schema';
import { MenuUncheckedUpdateWithoutOrdersSelectedInInputObjectSchema } from './MenuUncheckedUpdateWithoutOrdersSelectedInInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuUpdateOneWithoutOrdersSelectedInNestedInput> =
  z
    .object({
      create: z
        .union([
          z.lazy(() => MenuCreateWithoutOrdersSelectedInInputObjectSchema),
          z.lazy(
            () => MenuUncheckedCreateWithoutOrdersSelectedInInputObjectSchema,
          ),
        ])
        .optional(),
      connectOrCreate: z
        .lazy(() => MenuCreateOrConnectWithoutOrdersSelectedInInputObjectSchema)
        .optional(),
      upsert: z
        .lazy(() => MenuUpsertWithoutOrdersSelectedInInputObjectSchema)
        .optional(),
      disconnect: z.boolean().optional(),
      delete: z.boolean().optional(),
      connect: z.lazy(() => MenuWhereUniqueInputObjectSchema).optional(),
      update: z
        .union([
          z.lazy(() => MenuUpdateWithoutOrdersSelectedInInputObjectSchema),
          z.lazy(
            () => MenuUncheckedUpdateWithoutOrdersSelectedInInputObjectSchema,
          ),
        ])
        .optional(),
    })
    .strict();

export const MenuUpdateOneWithoutOrdersSelectedInNestedInputObjectSchema =
  Schema;
