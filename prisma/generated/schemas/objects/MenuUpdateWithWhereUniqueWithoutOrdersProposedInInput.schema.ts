import { z } from 'zod';
import { MenuWhereUniqueInputObjectSchema } from './MenuWhereUniqueInput.schema';
import { MenuUpdateWithoutOrdersProposedInInputObjectSchema } from './MenuUpdateWithoutOrdersProposedInInput.schema';
import { MenuUncheckedUpdateWithoutOrdersProposedInInputObjectSchema } from './MenuUncheckedUpdateWithoutOrdersProposedInInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuUpdateWithWhereUniqueWithoutOrdersProposedInInput> =
  z
    .object({
      where: z.lazy(() => MenuWhereUniqueInputObjectSchema),
      data: z.union([
        z.lazy(() => MenuUpdateWithoutOrdersProposedInInputObjectSchema),
        z.lazy(
          () => MenuUncheckedUpdateWithoutOrdersProposedInInputObjectSchema,
        ),
      ]),
    })
    .strict();

export const MenuUpdateWithWhereUniqueWithoutOrdersProposedInInputObjectSchema =
  Schema;
