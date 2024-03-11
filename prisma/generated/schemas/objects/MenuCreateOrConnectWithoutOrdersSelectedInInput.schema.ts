import { z } from 'zod';
import { MenuWhereUniqueInputObjectSchema } from './MenuWhereUniqueInput.schema';
import { MenuCreateWithoutOrdersSelectedInInputObjectSchema } from './MenuCreateWithoutOrdersSelectedInInput.schema';
import { MenuUncheckedCreateWithoutOrdersSelectedInInputObjectSchema } from './MenuUncheckedCreateWithoutOrdersSelectedInInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuCreateOrConnectWithoutOrdersSelectedInInput> =
  z
    .object({
      where: z.lazy(() => MenuWhereUniqueInputObjectSchema),
      create: z.union([
        z.lazy(() => MenuCreateWithoutOrdersSelectedInInputObjectSchema),
        z.lazy(
          () => MenuUncheckedCreateWithoutOrdersSelectedInInputObjectSchema,
        ),
      ]),
    })
    .strict();

export const MenuCreateOrConnectWithoutOrdersSelectedInInputObjectSchema =
  Schema;
