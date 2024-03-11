import { z } from 'zod';
import { MenuCreateWithoutOrdersSelectedInInputObjectSchema } from './MenuCreateWithoutOrdersSelectedInInput.schema';
import { MenuUncheckedCreateWithoutOrdersSelectedInInputObjectSchema } from './MenuUncheckedCreateWithoutOrdersSelectedInInput.schema';
import { MenuCreateOrConnectWithoutOrdersSelectedInInputObjectSchema } from './MenuCreateOrConnectWithoutOrdersSelectedInInput.schema';
import { MenuWhereUniqueInputObjectSchema } from './MenuWhereUniqueInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuCreateNestedOneWithoutOrdersSelectedInInput> =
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
      connect: z.lazy(() => MenuWhereUniqueInputObjectSchema).optional(),
    })
    .strict();

export const MenuCreateNestedOneWithoutOrdersSelectedInInputObjectSchema =
  Schema;
