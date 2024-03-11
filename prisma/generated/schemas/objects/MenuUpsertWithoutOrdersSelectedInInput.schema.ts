import { z } from 'zod';
import { MenuUpdateWithoutOrdersSelectedInInputObjectSchema } from './MenuUpdateWithoutOrdersSelectedInInput.schema';
import { MenuUncheckedUpdateWithoutOrdersSelectedInInputObjectSchema } from './MenuUncheckedUpdateWithoutOrdersSelectedInInput.schema';
import { MenuCreateWithoutOrdersSelectedInInputObjectSchema } from './MenuCreateWithoutOrdersSelectedInInput.schema';
import { MenuUncheckedCreateWithoutOrdersSelectedInInputObjectSchema } from './MenuUncheckedCreateWithoutOrdersSelectedInInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuUpsertWithoutOrdersSelectedInInput> = z
  .object({
    update: z.union([
      z.lazy(() => MenuUpdateWithoutOrdersSelectedInInputObjectSchema),
      z.lazy(() => MenuUncheckedUpdateWithoutOrdersSelectedInInputObjectSchema),
    ]),
    create: z.union([
      z.lazy(() => MenuCreateWithoutOrdersSelectedInInputObjectSchema),
      z.lazy(() => MenuUncheckedCreateWithoutOrdersSelectedInInputObjectSchema),
    ]),
  })
  .strict();

export const MenuUpsertWithoutOrdersSelectedInInputObjectSchema = Schema;
