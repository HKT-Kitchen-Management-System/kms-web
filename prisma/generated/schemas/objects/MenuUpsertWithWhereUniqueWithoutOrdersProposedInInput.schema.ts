import { z } from 'zod';
import { MenuWhereUniqueInputObjectSchema } from './MenuWhereUniqueInput.schema';
import { MenuUpdateWithoutOrdersProposedInInputObjectSchema } from './MenuUpdateWithoutOrdersProposedInInput.schema';
import { MenuUncheckedUpdateWithoutOrdersProposedInInputObjectSchema } from './MenuUncheckedUpdateWithoutOrdersProposedInInput.schema';
import { MenuCreateWithoutOrdersProposedInInputObjectSchema } from './MenuCreateWithoutOrdersProposedInInput.schema';
import { MenuUncheckedCreateWithoutOrdersProposedInInputObjectSchema } from './MenuUncheckedCreateWithoutOrdersProposedInInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuUpsertWithWhereUniqueWithoutOrdersProposedInInput> =
  z
    .object({
      where: z.lazy(() => MenuWhereUniqueInputObjectSchema),
      update: z.union([
        z.lazy(() => MenuUpdateWithoutOrdersProposedInInputObjectSchema),
        z.lazy(
          () => MenuUncheckedUpdateWithoutOrdersProposedInInputObjectSchema,
        ),
      ]),
      create: z.union([
        z.lazy(() => MenuCreateWithoutOrdersProposedInInputObjectSchema),
        z.lazy(
          () => MenuUncheckedCreateWithoutOrdersProposedInInputObjectSchema,
        ),
      ]),
    })
    .strict();

export const MenuUpsertWithWhereUniqueWithoutOrdersProposedInInputObjectSchema =
  Schema;
