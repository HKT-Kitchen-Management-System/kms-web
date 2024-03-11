import { z } from 'zod';
import { MenuWhereUniqueInputObjectSchema } from './MenuWhereUniqueInput.schema';
import { MenuUpdateWithoutItemsInputObjectSchema } from './MenuUpdateWithoutItemsInput.schema';
import { MenuUncheckedUpdateWithoutItemsInputObjectSchema } from './MenuUncheckedUpdateWithoutItemsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuUpdateWithWhereUniqueWithoutItemsInput> = z
  .object({
    where: z.lazy(() => MenuWhereUniqueInputObjectSchema),
    data: z.union([
      z.lazy(() => MenuUpdateWithoutItemsInputObjectSchema),
      z.lazy(() => MenuUncheckedUpdateWithoutItemsInputObjectSchema),
    ]),
  })
  .strict();

export const MenuUpdateWithWhereUniqueWithoutItemsInputObjectSchema = Schema;
