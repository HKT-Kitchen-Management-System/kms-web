import { z } from 'zod';
import { MenuWhereUniqueInputObjectSchema } from './MenuWhereUniqueInput.schema';
import { MenuCreateWithoutOrdersProposedInInputObjectSchema } from './MenuCreateWithoutOrdersProposedInInput.schema';
import { MenuUncheckedCreateWithoutOrdersProposedInInputObjectSchema } from './MenuUncheckedCreateWithoutOrdersProposedInInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuCreateOrConnectWithoutOrdersProposedInInput> =
  z
    .object({
      where: z.lazy(() => MenuWhereUniqueInputObjectSchema),
      create: z.union([
        z.lazy(() => MenuCreateWithoutOrdersProposedInInputObjectSchema),
        z.lazy(
          () => MenuUncheckedCreateWithoutOrdersProposedInInputObjectSchema,
        ),
      ]),
    })
    .strict();

export const MenuCreateOrConnectWithoutOrdersProposedInInputObjectSchema =
  Schema;
